import React from 'react'
import { AbsoluteFill, Audio, Composition, Img, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame } from 'remotion'
import timeline from '../.work/timeline.json'
import './visual.css'
import { delayRender, continueRender, cancelRender } from 'remotion'
const fontReady = delayRender('Carregando Inter')
const face = new FontFace('InterVideo', 'url(' + staticFile('inter.woff2') + ')', {weight:'100 900'})
face.load().then(loaded => {document.fonts.add(loaded); continueRender(fontReady)}).catch(cancelRender)

const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'}
const img = (name) => staticFile(name)
const chapters = ['Problema','Carteira','Assistência','Resultado','Validação']
const chapter = id => id === 'origem' || id === 'abertura' ? 0 : ['login','carteira','emissao'].includes(id) ? 1 : ['pedido','proposta','abertos','vazio'].includes(id) ? 2 : id === 'fecho' ? 4 : 3
const source = {
  login:'Sessão de demonstração', carteira:'Comercial  /  Carteira de pedidos',
  emissao:'Comercial  /  Carteira de pedidos', pedido:'Carteira  /  Criar filtro',
  proposta:'Carteira  /  Criar filtro', abertos:'Comercial  /  Carteira de pedidos',
  vazio:'Carteira  /  Filtros', falha:'Carteira  /  Geração de relatório',
  salvo:'Atividade  /  Detalhe do relatório', historico:'Atividade  /  Relatórios gerados',
  download:'Atividade  /  Detalhe do relatório', pdf:'Carteira de pedidos  /  PDF baixado',
  auditoria:'Administração  /  Auditoria',
}
const views = {
  login:[28,85,1344,615], carteira:[0,0,1440,620], emissao:[247,120,1193,409],
  pedido:[824,174,598,327], proposta:[766,174,659,518], abertos:[248,190,1182,475],
  vazio:[248,102,1184,410], falha:[248,85,1184,480], salvo:[244,76,1188,490],
  historico:[250,80,1180,410], download:[244,76,1188,475], auditoria:[250,90,1178,525],
}
function ChapterBar({ id }) {
  const active = chapter(id)
  return <div className="chapterBar">{chapters.map((item,i)=><div key={item} className={i===active ? 'current':''}><i/>{item}</div>)}</div>
}
function Label({children}) { return <div className="eyebrow"><i/>{children}</div> }
function Cover() {
  const f = useCurrentFrame()
  return <div className="cover">
    <div className="coverPhoto"><Img src={img('expedicao.webp')} style={{transform:'scale('+interpolate(f,[0,250],[1.03,1.085],clamp)+')'}} /></div>
    <div className="coverPanel"><Img className="brand" src={img('ArecoNew.png')} />
      <div className="coverText"><Label>Desafio de Design Engineer</Label><h1>O que falta<br/><em>entregar</em><br/>esta semana?</h1></div>
      <div className="coverBottom"><b>Carteira de pedidos</b><span>Discovery e protótipo funcional</span></div>
    </div>
  </div>
}
function Brief() {
  return <div className="paperGrid"><div className="briefText"><Label>O ponto de partida</Label>
    <h2>Traduzir uma<br/>pergunta em<br/><em>critérios.</em></h2>
    <p>Quem atende o cliente conhece o pedido. Na consulta, ainda precisa escolher qual data representa a pergunta.</p>
  </div><div className="briefFigure"><div className="figureHeader">Referência do desafio <span>p. 2</span></div>
    <Img src={img('referencia.png')}/><div className="figureFoot">Gerador de Cubos · detalhe da tela fornecida no briefing</div></div></div>
}
function Evidence({id}) {
  const emission = id==='emissao'
  return <div className="evidence">
    <div><span>Pedido em foco</span><strong>{emission?'P-102':'P-101'}</strong></div>
    <div><span>Cliente</span><strong>{emission?'Casa Mantiqueira':'Cedro Distribuidora'}</strong></div>
    <div className={emission?'selected':''}><span>Emissão</span><strong>{emission?'01 dez':'26 nov'}</strong></div>
    <div className={emission?'':'selected'}><span>Entrega prevista</span><strong>{emission?'08 dez':'04 dez'}</strong></div>
  </div>
}
function Desktop({scene,rect,w,h}) {
  const f = useCurrentFrame()
  const index = Math.floor(f / 3) + 1
  const live = index <= scene.take
  const path = live ? 'telas/'+scene.id+'/'+String(index).padStart(4,'0')+'.jpg' : 'telas/'+scene.id+'.png'
  const [x,y,width,height] = rect
  const scale = Math.min(w/width,h/height)
  return <div style={{position:'relative',width:w,height:h,overflow:'hidden',background:'#f5f5f7'}}>
    <Img src={img(path)} style={{position:'absolute',width:1440*scale,height:760*scale,maxWidth:'none',left:(w-width*scale)/2-x*scale,top:(h-height*scale)/2-y*scale}}/>
  </div>
}
function Application({scene}) {
  const f = useCurrentFrame()
  const isDetail = ['emissao','abertos'].includes(scene.id) && f >= scene.cues[1].from
  const isAssistant = scene.id === 'pedido' || scene.id === 'proposta'
  const focused = isAssistant && (scene.id === 'pedido' || f >= scene.take*3)
  const w = focused ? 1100 : 1790
  const h = isDetail ? 485 : 650
  return <div className="screenArea">
    <div className="screenHead"><span><i/>{source[scene.id]}</span><span>{scene.id==='falha'?'Falha simulada na gravação':scene.id==='pdf'?'Arquivo da execução':'Protótipo com dados fictícios'}</span></div>
    <div className="screenBody">
      {focused && <div className="sideNote"><Label>{scene.id==='pedido'?'Solicitação':'Critérios propostos'}</Label>
        {scene.id==='pedido'?<blockquote>“Entregas em aberto desta semana.”</blockquote>:<div className="criteria"><div><small>Campo de data</small>Entrega prevista</div><div><small>Período</small>Esta semana</div><div><small>Situação</small>Em aberto</div></div>}
      </div>}
      {scene.id==='pdf' ? <div className="pdf"><Img src={img('telas/pdf.png')}/></div> :
        <Desktop scene={scene} rect={isDetail ? (scene.id==='emissao' ? [250,184,1180,324] : [250,347,1180,324]) : focused ? views[scene.id] : isAssistant ? [240,90,1190,615] : views[scene.id]} w={w} h={h}/>}
    </div>
    {isDetail && <Evidence id={scene.id}/>}
  </div>
}
function Closing() {
  return <div className="closing"><div className="endQuestion"><Label>Teste de uso proposto</Label><h2>A analista<br/>consegue <em>explicar</em><br/>o resultado?</h2></div>
    <div className="metrics">{[
      ['Conclusão sem ajuda','Chegou ao PDF por conta própria?'],
      ['Tempo até o arquivo','Quanto levou do início da tarefa ao download?'],
      ['Escolha do campo','Por que usou emissão ou entrega prevista?'],
    ].map(([title,copy])=><div key={title}><b>{title}</b><p>{copy}</p></div>)}</div></div>
}
function Scene({scene}) {
  const f = useCurrentFrame()
  const special = ['abertura','fecho','origem'].includes(scene.id)
  const current = scene.cues.find(c=>f>=c.from && f<c.from+c.frames)
  const reveal = interpolate(f,[0,10],[.94,1],clamp)
  return <AbsoluteFill className={'frame '+(special?'special':'')}>
    <div className="visual" style={{opacity:reveal}}>
      {scene.id==='abertura'?<Cover/>:
        <><div className="mast"><span>ARECO <i/> DESIGN DE PRODUTO</span><ChapterBar id={scene.id}/></div>
          {scene.id==='origem'?<Brief/>:scene.id==='fecho'?<Closing/>:
            <><div className="sceneTitle"><Label>{scene.etapa}</Label><h2>{scene.titulo}</h2></div><Application scene={scene}/></>}
        </>}
    </div>
    <div className="caption"><span>{current?.caption}</span></div>
    <div className="progress" style={{width:(100*(scene.from+f+1)/timeline.frames)+'%'}}/>
  </AbsoluteFill>
}
function Film() {
  return <AbsoluteFill><Audio src={img('narracao.wav')}/>{timeline.cenas.map(scene=><Sequence key={scene.id} from={scene.from} durationInFrames={scene.frames}><Scene scene={scene}/></Sequence>)}</AbsoluteFill>
}
function Root() {return <Composition id="CarteiraAreco" component={Film} width={1920} height={1080} fps={timeline.fps} durationInFrames={timeline.frames}/>}
registerRoot(Root)
