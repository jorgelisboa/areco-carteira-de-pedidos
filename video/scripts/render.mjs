import { existsSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { bundle } from '@remotion/bundler'
import { selectComposition, renderMedia, renderStill } from '@remotion/renderer'
import { video, media, work, output } from './paths.mjs'

const serveUrl = await bundle({
  entryPoint:resolve(video,'src/index.jsx'),rootDir:video,publicDir:media,
  outDir:mkdtempSync(resolve(tmpdir(),'areco-remotion-')),enableCaching:false,
})
const browserExecutable = process.env.CHROME_ARECO || chromium.executablePath()
if (!existsSync(browserExecutable)) throw new Error('Instale o Chromium com npx playwright install chromium.')
const base = { serveUrl,browserExecutable,logLevel:'error' }
const composition = await selectComposition({...base,id:'CarteiraAreco'})
if(process.argv.includes('--amostras')) {
  const {cenas} = JSON.parse(readFileSync(resolve(work,'timeline.json'),'utf8'))
  for (const s of cenas) {
    const frame = s.from+Math.min(s.frames-1, s.cues[1]?.from+12 || Math.floor(s.frames*.64))
    await renderStill({...base,composition,frame,scale:.5,output:resolve(work,'amostra-'+s.id+'.jpg'),imageFormat:'jpeg'})
  }
} else {
  let next=0
  await renderMedia({...base,composition,outputLocation:resolve(output,'Areco-Carteira-de-pedidos.mp4'),
    codec:'h264',audioCodec:'aac',audioBitrate:'192k',pixelFormat:'yuv420p',crf:19,x264Preset:'fast',
    jpegQuality:94,concurrency:4,overwrite:true,
    metadata:{title:'Carteira de pedidos | Desafio de Design Engineer',comment:'Protótipo de demonstração com dados fictícios e narração em português do Brasil.'},
    onProgress:({progress})=>{ if(progress>=next) { console.log(Math.floor(progress*100)+'%'); next+=.1 } },
  })
}
