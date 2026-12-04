# Carteira de pedidos · Desafio Areco

Uma analista recebe a pergunta “quais pedidos em aberto têm entrega prevista nesta semana?”. O protótipo permite formular o recorte em português, revisar os critérios reconhecidos, conferir os pedidos e guardar um PDF daquela execução.

[Assistir à demonstração narrada e legendada](entrega/Areco-Carteira-de-pedidos.mp4) · [Ler o discovery](docs/discovery.md) · [Consultar roteiro e telas](entrega/roteiro.md)

## Executar o protótipo

Use Node.js 24 e npm. Na raiz do projeto, execute:

```sh
npm ci
npm run dev
```

Abra a URL local indicada pelo Vite. Escolha **Marina Costa · Analista**, entre na carteira e abra **Criar filtro**. Escreva **entregas em aberto desta semana**, clique em **Interpretar**, revise e clique em **Aplicar filtro**. Feche o criador de filtro e escolha **Gerar relatório**. O registro fica em **Relatórios gerados** e permite baixar o PDF.

A data comercial de referência é 02/12/2026. A semana do cenário vai de 30/11 a 06/12, inclusive. Com Marina, a consulta acima retorna quatro pedidos e R$ 20.498,45. O histórico registra o instante real de cada execução.

## Decisões de implementação

- React, TypeScript e Tailwind organizam a interface. O tema usa Inter e tokens de cor e espaçamento. A tabela de pedidos é reutilizada na prévia e no detalhe do relatório.
- A sessão carrega a carteira autorizada pela conta fictícia. O gestor tem alcance de equipe. A conta administrativa de demonstração também pode consultar relatórios e eventos. A autorização é simulada no navegador.
- O assistente interpreta localmente um vocabulário limitado. Ele propõe critérios que a pessoa pode aplicar ou descartar. A aplicação também aceita algumas condições escritas na aba SQL de filtro. A confirmação de emissão é um clique explícito em **Gerar relatório**.
- A consulta calcula os valores em centavos. A geração guarda linhas, total, arquivo e evento de sucesso no IndexedDB. O histórico recupera o arquivo guardado. Uma falha de gravação pode ser registrada como evento e permite repetir a tentativa mantendo a seleção.

## Participação da IA e correções

A IA apoiou a leitura do briefing, a redação do roteiro, a automação da captura e a composição do vídeo em Remotion. O ensaio automatizado pela interface revelou uma falha na edição manual dos filtros. Campos opcionais sem seleção entravam na URL como texto e eliminavam os resultados. Os controles passaram a usar a mesma atualização de critérios do assistente. Uma asserção na captura verifica que o filtro manual de emissão encontra o P-102. A gravação também confere as quatro linhas obtidas com o assistente e o arquivo efetivamente baixado.

A narração é sintética em português brasileiro. As telas comerciais vêm de uma sessão do protótipo. A falha de armazenamento é provocada apenas na sessão descartável de gravação.

## Verificar e reproduzir

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

[Pipeline para gravar e renderizar o vídeo](video/README.md)

Com mais tempo, a primeira prioridade seria testar a tarefa com analistas. Dois ajustes de produto a avaliar são persistir o conjunto completo de filtros no cabeçalho do arquivo e permitir desfazer uma proposta logo após aplicá-la.
