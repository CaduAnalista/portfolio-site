# Blog (`blog.html` + `artigo.html`)

Criado em 07/12/2026, a pedido do Carlos: um "caderno de estudos" para atrair visitas, **claro e com leitura agradável, como um livro**. 🟡 Aguardando OK. Os 2 textos atuais são **exemplos** (etiqueta "Exemplo").

## Como publicar um texto novo

1. **Escreva o texto** num arquivo `.md` dentro da pasta `blog/` (ex.: `blog/meu-texto.md`). Não precisa pôr o título dentro do arquivo: ele vem da lista. Formatação aceita:
   - `## Subtítulo` (vira o "Neste texto" do lado e ganha um ornamento), `### Subtítulo menor`
   - `**negrito**`, `*itálico*`, `[texto do link](https://...)`
   - listas com `- item` ou `1. item`
   - `> citação` (vira destaque em itálico com barra bronze)
   - `---` (separador · · ·)
   - imagem sozinha numa linha: `![legenda](blog/img/foto.webp)`
   - tabelas simples com `| coluna | coluna |`
2. **Cadastre na lista** `dados/blog.js`: copie um bloco `{ ... }`, cole no topo e preencha título, `slug` (endereço, sem acento nem espaço), `arquivo`, `data` (AAAA-MM-DD), `resumo`, `frase` (opcional, para a capa), `tags`, `capa` (opcional), `exemplo: false`.
3. Para guardar um rascunho sem mostrar: `publicado: false`.
4. Publicar no site é o mesmo de sempre: commit + push (ou pedir aqui).

O número do capítulo e o tempo de leitura são calculados sozinhos (pela data e pelo tamanho do texto). O texto mais novo aparece como "livro aberto" no topo; todos aparecem no Sumário, com filtro por tema.

## Visual (tema "papel")

- Fundo creme quente `#F3EADC`, página `#FBF6EE`, texto marrom muito escuro `#2A1E15` (nunca branco puro nem preto puro: menos cansaço na leitura).
- Títulos em Cormorant Garamond; **texto corrido em Source Serif 4**, 20px (18,5px no celular), entrelinha 1,8, no máximo ~66 caracteres por linha.
- Letra capitular bronze no primeiro parágrafo, ornamento ❧ nos subtítulos, citação com barra bronze.
- Página de leitura: barra de progresso no topo, "Neste texto" à esquerda (computador), botões A−/A+ para o tamanho da letra (fica guardado), compartilhar (WhatsApp, LinkedIn, copiar link), "Capítulo anterior / Próximo capítulo".
- Cabeçalho e rodapé em versão clara. WhatsApp fixo como nas outras páginas.

Arquivos: `assets/blog.css`, `assets/blog.js`, `dados/blog.js`, `blog/*.md`.
