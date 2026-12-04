import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync,statSync } from 'node:fs'
import { resolve } from 'node:path'
import { run,output,work } from './paths.mjs'

const movie = resolve(output,'Areco-Carteira-de-pedidos.mp4')
const timeline = JSON.parse(readFileSync(resolve(work,'timeline.json')))
const info = JSON.parse(run('ffprobe',['-v','error','-show_format','-show_streams','-of','json',movie],{stdio:'pipe',encoding:'utf8'}))
const video = info.streams.find(s=>s.codec_type==='video')
const audio = info.streams.find(s=>s.codec_type==='audio')
assert.equal(video.codec_name,'h264')
assert.equal(audio.codec_name,'aac')
// FFprobe names full-range 8-bit 4:2:0 yuvj420p and limited-range 4:2:0 yuv420p.
assert.ok(['yuv420p','yuvj420p'].includes(video.pix_fmt),video.pix_fmt)
assert.equal(video.width,1920)
assert.equal(video.height,1080)
assert.equal(video.r_frame_rate,'24/1')
assert.equal(Number(video.nb_frames),timeline.frames)
assert.ok(Math.abs(Number(audio.duration)-timeline.frames/timeline.fps)<.15)
assert.ok(Number(info.format.duration)<=600)
const srt = readFileSync(resolve(output,'legendas.srt'),'utf8').trim().split(/\r?\n\s*\n/)
const stamp = f => new Date(Math.round(f * 1000 / timeline.fps)).toISOString().slice(11,23).replace('.',',')
const cues = timeline.cenas.flatMap(s=>s.cues.map(c=>({...c,absolute:s.from+c.from})))
assert.equal(srt.length,cues.length)
cues.forEach((c,i)=>{
  const expected = [i+1,stamp(c.absolute)+' --> '+stamp(c.absolute+c.frames),c.caption].join('\n')
  assert.equal(srt[i],expected)
})
run('ffmpeg',['-v','error','-xerror','-i',movie,'-map','0:v','-map','0:a','-f','null','-'])
const meter = spawnSync('ffmpeg',['-hide_banner','-nostats','-i',movie,'-vn','-af','ebur128=peak=true','-f','null','-'],{encoding:'utf8',maxBuffer:4*1024*1024})
assert.equal(meter.status,0)
const summary = meter.stderr.slice(meter.stderr.lastIndexOf('Summary:'))
const loudness = Number(summary.match(/I:\s*(-?[0-9.]+) LUFS/)?.[1])
const peak = Number(summary.match(/Peak:\s*(-?[0-9.]+) dBFS/)?.[1])
assert.ok(loudness >= -22 && loudness <= -12 && peak < 0,summary)
console.log('Narração:',loudness,'LUFS e pico de',peak,'dBFS.')
console.log('Conferido:',info.format.duration+' s,',video.width+'×'+video.height+',',video.codec_name+'/'+audio.codec_name+',',srt.length+' legendas,',(statSync(movie).size/1000000).toFixed(1)+' MB.')
