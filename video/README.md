# Pipeline de gravação

O comando abaixo testa a aplicação, inicia uma prévia apenas em localhost, abre uma sessão isolada do Chromium e grava as ações sobre o protótipo. Baixa o relatório real, confere o conteúdo, sintetiza a narração, calcula o tempo das legendas, renderiza em Remotion e decodifica o MP4 inteiro para verificar a entrega.

## Ambiente

O pipeline foi executado em macOS com Node.js 24, npm, a voz brasileira Luciana do comando `say`, FFmpeg e FFprobe no PATH. O verificador de PDF usa Python com `pypdf` e `pypdfium2`. O protótipo e as ferramentas do vídeo têm instalações e lockfiles próprios.

A partir da raiz:

```sh
npm ci
npm --prefix video ci
cd video
npx playwright install chromium
python3 -m venv .work/venv
.work/venv/bin/pip install pypdf pypdfium2 Pillow
PYTHON_ARECO=.work/venv/bin/python npm run produzir
```

Também é possível indicar um Python já preparado em `PYTHON_ARECO`. A narração usa `VOZ_ARECO` e `RITMO_ARECO` quando definidos. O caminho de um Chromium compatível para a renderização pode ser indicado em `CHROME_ARECO`.

## Arquivos e etapas

| Etapa | Fonte | Resultado |
|---|---|---|
| Roteiro editorial | `roteiro.mjs` | Ordem das cenas, planos, falas e pronúncia de números. |
| Captura | `scripts/capturar.mjs` | Gravações reais, quadros de leitura e relatório baixado. Verifica as interações, o conteúdo da prévia e os eventos de auditoria. |
| Conferência do arquivo | `scripts/conferir_pdf.py` | Lê o PDF baixado e compara com os dados capturados na tela. Renderiza a página utilizada no vídeo. |
| Voz e legendas | `scripts/narrar.mjs` | Mede cada fala e produz uma faixa de áudio normalizada, a linha do tempo, o roteiro com minutagem e o SRT. |
| Montagem | `src/index.jsx` e `src/visual.css` | Combina as tomadas, os quadros ampliados da interface, o recorte do briefing e os destaques editoriais. As legendas ficam visíveis no próprio vídeo. |
| Renderização e verificação | `scripts/render.mjs` e `scripts/verificar.mjs` | MP4 H.264 com AAC, 1920 × 1080 a 24 fps. Confere o número de quadros, a duração das faixas e as legendas. |

`assets/referencia.png` é um recorte da página 2 do briefing fornecido para o processo seletivo. A fotografia de expedição e a marca já fazem parte dos recursos locais do protótipo. A falha de armazenamento é induzida uma vez na sessão automatizada para exercitar a recuperação real. A data comercial da base permanece fixa. O horário e o identificador da execução são gerados a cada gravação.

Os arquivos para entrega ficam em [entrega](../entrega). Para refazer apenas as imagens finais a partir de uma captura e narração já concluídas, execute `npm run render` na pasta do vídeo. Para rever as amostras das cenas, execute `node scripts/render.mjs --amostras`.
