import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { cenas } from '../roteiro.mjs'
import { fps, media, output, run, work } from './paths.mjs'

const stamp = frames => {
  const ms = Math.round(1000 * frames / fps)
  return new Date(ms).toISOString().slice(11,23).replace('.',',')
}
const takes = JSON.parse(readFileSync(resolve(media,'takes.json'),'utf8'))
const dir = resolve(work,'voz')
mkdirSync(dir,{recursive:true})
const samplesPerFrame = 48000/fps
const pcm = []
const silencio = frames => pcm.push(Buffer.alloc(frames * samplesPerFrame * 2))
let frame = 0
const subtitles = []
const script = ['# Roteiro de gravação', '', 'Carteira de pedidos · Desafio de Design Engineer · Narração sintética em português do Brasil.', '']
const timeline = []
for (const [index,scene] of cenas.entries()) {
  const start = frame
  const cues = []
  const pre = index === 0 ? 12 : 6
  silencio(pre); frame += pre
  for(const [i,item] of scene.falas.entries()){
    const caption = typeof item === 'string' ? item : item.texto
    const spoken = typeof item === 'string' ? item : item.voz
    const file = resolve(dir,scene.id + '-' + i + '.aiff')
    run('say',['-v',process.env.VOZ_ARECO || 'Luciana','-r',process.env.RITMO_ARECO || '188','-o',file,spoken])
    const sound = run('ffmpeg',['-loglevel','error','-i',file,'-af','silenceremove=start_periods=1:start_threshold=-52dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-52dB:start_silence=0.09,areverse','-ac','1','-ar','48000','-f','s16le','pipe:1'],{stdio:'pipe',maxBuffer:8000000})
    if(sound.length < 18000) throw new Error('Locução vazia em ' + file)
    const duration = Math.ceil(sound.length/(2*samplesPerFrame))
    pcm.push(sound, Buffer.alloc(duration*samplesPerFrame*2-sound.length))
    cues.push({from:frame-start,frames:duration,caption})
    subtitles.push([subtitles.length+1,stamp(frame)+' --> '+stamp(frame+duration),caption,''].join('\n'))
    frame += duration
    silencio(5); frame += 5
  }
  const post = index === cenas.length-1 ? 24 : 6
  silencio(post); frame += post
  timeline.push({id:scene.id,etapa:scene.etapa,titulo:scene.titulo,from:start,frames:frame-start,cues,take:takes[scene.id] || 0})
  script.push('## '+stamp(start).slice(3,8)+'–'+stamp(frame).slice(3,8)+' · '+scene.titulo,'',scene.plano,'',...cues.map(c=>c.caption.startsWith('“') ? c.caption : '“'+c.caption+'”'),'')
}
if(frame / fps > 600) throw new Error('O vídeo ultrapassa dez minutos.')
const raw = resolve(work,'locucao.pcm')
writeFileSync(raw,Buffer.concat(pcm))
run('ffmpeg',['-loglevel','error','-y','-f','s16le','-ar','48000','-ac','1','-i',raw,'-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-ac','1','-c:a','pcm_s16le',resolve(media,'narracao.wav')])
writeFileSync(resolve(work,'timeline.json'),JSON.stringify({fps,frames:frame,cenas:timeline},null,2))
writeFileSync(resolve(output,'legendas.srt'),subtitles.join('\n')+'\n')
writeFileSync(resolve(output,'roteiro.md'),script.join('\n')+'\n')
console.log('Locução e legendas:',stamp(frame),'em',cenas.length,'cenas.')
