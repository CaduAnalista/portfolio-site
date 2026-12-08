# Blog (`blog.html` + `artigo.html`)

Criado em 07/12/2026, a pedido do Carlos: um "caderno de estudos" para atrair visitas, **claro e com leitura agradável, como um livro**. Os 2 textos atuais são **exemplos** (etiqueta "Exemplo").

07/12/2026: refeito no visual de um **blog limpo de duas colunas** (referência "Clean Blog Layout" que ele mandou), mantendo as cores de papel. 🟡 Aguardando OK.

## Como publicar um texto novo

1. **Escreva o texto** num arquivo `.md` dentro da pasta `blog/` (ex.: `blog/meu-texto.md`). Não precisa pôr o título dentro do arquivo: ele vem da lista. Formatação aceita:
   - `## Subtítulo` (vira o "Neste texto" da barra lateral), `### Subtítulo menor`
   - `**negrito**`, `*itálico*`, `[texto do link](https://...)`
   - listas com `- item` ou `1. item`
   - `> citação` (vira destaque em itálico com barra bronze)
   - `---` (separador · · ·)
   - imagem sozinha numa linha: `![legenda](blog/img/foto.webp)`
   - tabelas simples com `| coluna | coluna |`
2. **Cadastre na lista** `dados/blog.js`: copie um bloco `{ ... }`, cole no topo e preencha título, `slug` (endereço, sem acento nem espaço), `arquivo`, `data` (AAAA-MM-DD), `resumo`, `categoria` (o assunto principal: vira o menu "Categorias"), `tags` (palavras-chave), `capa` (opcional: sem imagem, o site desenha uma capa com o nome da categoria), `exemplo: false`.
3. Para guardar um rascunho sem mostrar: `publicado: false`.
4. Publicar no site é o mesmo de sempre: commit + push (ou pedir aqui).

O tempo de leitura e a contagem de cada categoria são calculados sozinhos. O texto mais novo aparece em destaque no topo; os outros em cartões logo abaixo.

## Estrutura

- **Coluna principal:** título "Caderno de estudos", texto mais recente em destaque (capa, categoria, título, resumo, autor, data, tempo de leitura) e os outros em cartões de 2 colunas.
- **Barra lateral:** Buscar no blog · Sobre o autor · Categorias (com quantidade) · Textos recentes (com miniatura) · Tags · "Quer aplicar na sua empresa?" (WhatsApp).
- **Filtros pelo endereço:** `blog.html?cat=Dados`, `?tag=Gestão`, `?q=indicador`. Funcionam também a partir da página de leitura. Aparece "Categoria Dados: 1 texto · Limpar filtro".
- **Celular:** uma linha de assuntos (Todos, Dados, Estudos…) logo abaixo do título; a barra lateral vai para o fim da página.

## Visual (tema "papel")

- Fundo creme quente `#F3EADC`, página `#FBF6EE`, texto marrom muito escuro `#2A1E15` (nunca branco puro nem preto puro: menos cansaço na leitura).
- Títulos em Cormorant Garamond; **texto corrido em Source Serif 4**, 19px (18px no celular), entrelinha 1,8, no máximo ~66 caracteres por linha.
- Cartões em `#FAF4EA` com borda fina e cantos de 14 a 18px; etiqueta de categoria com fundo bronze bem claro.
- Capas desenhadas (quando não há imagem): degradê escuro bronze/verde por categoria (Dados, Gestão, Processos, Estudos têm cor fixa), nome da categoria em serifa itálica.
- Letra capitular bronze no primeiro parágrafo, citação com barra bronze.
- Página de leitura: mesmo layout de duas colunas; categoria, título à esquerda, linha com autor (CP), data e tempo de leitura, botões A−/A+ (fica guardado), capa larga, texto, compartilhar (WhatsApp, LinkedIn, copiar link), tags, "Texto anterior / Próximo texto". Na barra lateral, "Neste texto" fica preso no fim enquanto se lê (só no computador). Barra de progresso no topo.
- Cabeçalho do blog em **cartão flutuante arredondado** (só no computador). Rodapé em versão clara. WhatsApp fixo como nas outras páginas.

Arquivos: `assets/blog.css`, `assets/blog.js`, `dados/blog.js`, `blog/*.md`.
