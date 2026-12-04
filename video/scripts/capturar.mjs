import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { setTimeout as pause } from 'node:timers/promises'
import { chromium } from 'playwright'
import { preview } from '../../node_modules/vite/dist/node/index.js'
import { media, root, video, work, run } from './paths.mjs'

const server = await preview({ root, configFile: resolve(root, 'vite.config.ts'), preview: { host: '127.0.0.1', port: 0, open: false } })
const origin = 'http://127.0.0.1:' + server.httpServer.address().port
let browser
try {
  browser = await chromium.launch()
  const viewport = { width: 1440, height: 760 }
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1.5, timezoneId: 'America/Sao_Paulo', locale: 'pt-BR', acceptDownloads: true })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  const shots = resolve(media, 'telas')
  mkdirSync(shots, { recursive: true })
  const takes = {}
  const button = name => page.getByRole('button', { name, exact: true })
  const link = name => page.getByRole('link', { name, exact: true })
  const field = name => page.getByLabel(new RegExp('^' + name))
  const rows = () => page.locator('tbody tr').allTextContents()
  async function still(id) {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: resolve(shots, id + '.png'), animations: 'disabled' })
  }
  async function record(id, action) {
    const movie = resolve(work, id + '.webm')
    await page.screencast.start({ path: movie, size: viewport, quality: 95 })
    try { await pause(450); await action(); await pause(550) }
    finally { await page.screencast.stop() }
    await still(id)
    // Frame folders are specific to each take. The manifest bounds playback on re-recording.
    const dest = resolve(shots, id)
    mkdirSync(dest, { recursive: true })
    run('ffmpeg', ['-hide_banner','-loglevel','error','-y','-i',movie,'-vf','fps=8','-q:v','2',resolve(dest,'%04d.jpg')])
    const length = Number(run('ffprobe', ['-v','error','-show_entries','format=duration','-of','csv=p=0',movie], {stdio:'pipe', encoding:'utf8'}).trim())
    takes[id] = Math.min(readdirSync(dest).filter(f => f.endsWith('.jpg')).length, Math.max(1, Math.round(length * 8)))
    console.log('Capturado:', id)
  }
  await page.goto(origin)
  await button('Entrar').waitFor()
  await still('login')
  await record('carteira', async () => {
    await button('Entrar').click()
    await page.getByRole('heading', {name:'Carteira de pedidos',exact:true}).waitFor()
  })
  await record('emissao', async () => {
    await field('Campo de data').selectOption('emissao')
    await pause(500)
    await field('Período').selectOption('semana')
  })
  assert.match((await rows()).join(), /P-102/)
  assert.equal((await rows()).length, 1)
  await button('Criar filtro').click()
  await record('pedido', async () => {
    await field('Pedido em linguagem natural').pressSequentially('entregas em aberto desta semana', {delay:75})
  })
  await record('proposta', async () => {
    await button('Interpretar').click()
    await button('Aplicar filtro').waitFor()
  })
  assert.equal((await rows()).length, 1)
  assert.equal(await field('Campo de data').inputValue(), 'emissao')
  await record('abertos', async () => {
    await button('Aplicar filtro').click()
    await pause(600)
    await button('Fechar criador de filtro').click()
  })
  const pedidos = await page.locator('tbody tr').allInnerTexts()
  const numeros = await page.locator('tbody th').allInnerTexts()
  const total = (await page.locator('main strong').last().innerText()).replaceAll('\u00a0',' ')
  assert.deepEqual(numeros,['P-101','P-108','P-111','P-114'])
  assert.equal(total, 'R$ 20.498,45')
  await field('Cliente').selectOption({label:'Cedro Distribuidora'})
  await field('Situação').selectOption('Cancelado')
  await page.getByText('Nenhum pedido corresponde aos filtros aplicados.').waitFor()
  await still('vazio')
  await field('Cliente').selectOption('')
  await field('Situação').selectOption('Em aberto')

  // Fault injection only in the disposable test session. The real UI handles the error and retry.
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.add
    IDBObjectStore.prototype.add = function (...args) {
      if (this.name === 'relatorios') {
        IDBObjectStore.prototype.add = original
        throw new DOMException('Falha de gravação simulada para o teste', 'QuotaExceededError')
      }
      return original.apply(this, args)
    }
  })
  await button('Gerar relatório').click()
  await page.getByRole('alert').waitFor()
  assert.equal(await field('Situação').inputValue(),'Em aberto')
  await still('falha')
  await record('salvo',async () => {
    await button('Tentar novamente').click()
    await link('Baixar PDF').waitFor()
  })
  const id = new URL(page.url()).pathname.split('/').pop()
  await link('Relatórios gerados').click()
  await page.reload()
  const registro = page.locator('main').getByRole('link', {name:'Carteira de pedidos'})
  await registro.waitFor()
  assert.equal(await registro.count(),1)
  await still('historico')
  await record('download',async () => {
    await registro.click()
    assert.deepEqual(await page.locator('tbody tr').allInnerTexts(), pedidos)
    const received = page.waitForEvent('download')
    await link('Baixar PDF').click()
    await (await received).saveAs(resolve(work,'relatorio.pdf'))
  })
  await button('Sair').click()
  await field('Conta de demonstração').selectOption('helena')
  await button('Entrar').click()
  await link('Auditoria').click()
  await page.getByRole('heading',{name:'Gerar relatório · Sucesso'}).waitFor()
  assert.ok((await page.locator('article').allTextContents()).some(t=>t.includes(id)))
  await still('auditoria')
  const evidence = {pedidos, numeros, total, id, resumo:'Entrega prevista · 30/11/2026 a 06/12/2026'}
  writeFileSync(resolve(work,'evidencia.json'),JSON.stringify(evidence,null,2))
  writeFileSync(resolve(media,'takes.json'),JSON.stringify(takes,null,2))
  for (const file of ['expedicao.webp','ArecoNew.png']) copyFileSync(resolve(root,'public',file),resolve(media,file))
  copyFileSync(resolve(root,'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),resolve(media,'inter.woff2'))
  copyFileSync(resolve(video,'assets/referencia.png'),resolve(media,'referencia.png'))
  console.log('Prévia, relatório e auditoria conferidos.')
} finally {
  await browser?.close()
  await server.close()
}
