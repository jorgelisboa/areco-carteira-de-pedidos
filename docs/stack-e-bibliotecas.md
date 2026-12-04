# Stack e bibliotecas

O desafio pede React, Tailwind e JavaScript ou TypeScript, com dados fictícios e sem back-end real. A escolha deste projeto é **TypeScript, React e Vite**. Use o gerenciador npm e versione um único lockfile quando iniciar a implementação.

| Necessidade | Escolha e uso |
|---|---|
| Aplicação | `react`, `react-dom`, TypeScript em modo estrito, `vite` e `@vitejs/plugin-react`. Use o template React + TS. [Vite](https://vite.dev/guide/) |
| Estilos e interface | `tailwindcss`, `@tailwindcss/vite` e componentes shadcn/ui copiados para o projeto. Comece por login-02, sidebar, button, field, select, table e dialog conforme as páginas. Use `lucide-react` para ícones com ações identificáveis. [shadcn para Vite](https://ui.shadcn.com/docs/installation/vite) · [Tema Tailwind](https://tailwindcss.com/docs/theme) |
| Rotas | `react-router` em modo declarativo. Use `BrowserRouter`, rotas aninhadas, `NavLink` e `Outlet`. O layout e a sessão são compartilhados pelas páginas. [Roteamento](https://reactrouter.com/start/declarative/routing) |
| Dados fictícios | `@faker-js/faker` em pt-BR no gerador de desenvolvimento. Gere uma fixture reproduzível para o primeiro uso do banco. A base final inclui os quatro registros de verificação do guia de domínio. [Faker](https://fakerjs.dev/guide/usage.html) |
| Persistência local | IndexedDB com `idb`. Guarde modelos, execuções, PDFs como `Blob` e auditoria. Use transação para confirmar conjuntamente os dados da emissão. A aba pode guardar em `sessionStorage` apenas o identificador fictício para retomar a sessão. [idb](https://github.com/jakearchibald/idb) |
| Arquivo de relatório | `jspdf` e `jspdf-autotable`. Alimente a tabela do PDF com as linhas congeladas, repita o cabeçalho por página e inclua título, critérios, autor, data, total e paginação. Use `Intl` para moeda e datas. [jsPDF](https://github.com/parallax/jsPDF) · [AutoTable](https://github.com/simonbengtsson/jsPDF-AutoTable) |
| Verificação | ESLint do template e `vitest` para os casos determinísticos de domínio, permissões e geração. Exercite o fluxo de ponta a ponta com o roteiro abaixo. [Vitest](https://vitest.dev/guide/) |

## Ordem de integração

1. Crie o projeto React + TS, configure o plugin Tailwind de Vite e o alias `@/` para `src/`. Inicialize o shadcn no projeto Vite. Ao trazer `login-02`, adapte o exemplo à rota local e substitua o placeholder pela imagem especificada no [guia de login](login.md).
2. Gere a fixture com semente e datas fixas, inicialize o IndexedDB na primeira utilização e exponha a carga única da sessão. Mantenha o Faker na geração da fixture. O estado de navegação e o contexto de sessão do React bastam para o volume demonstrado.
3. Conecte a Carteira ao mesmo seletor usado pela exportação. A simulação da IA opera localmente sobre os critérios admitidos. A demonstração roda sem chaves de serviços externos.

## Verificação antes da demonstração

Execute a checagem de tipos, lint, testes de domínio e build de produção. Depois, em navegador, confira a sequência **entrar → ajustar entrega prevista → gerar → abrir histórico → baixar PDF**. Use um resultado com mais de uma página para verificar acentos, cabeçalhos, valores e contagem de linhas. Recarregue a página de detalhe e repita a entrada com outro cargo. Verifique uma chamada ao serviço de sessão por entrada e zero recargas da base ao navegar, filtrar ou gerar.
