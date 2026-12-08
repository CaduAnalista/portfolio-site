# Design tokens: Carlos Porto

Identidade visual do site. Tudo o que é cor, fonte, raio e movimento sai daqui.
Os mesmos valores estão como variáveis CSS no `:root` do `index.html`. Mudou aqui, muda lá.

**Conceito:** escuro quente e sofisticado (couro, café, bronze), com o verde floresta como destaque. Linhas finas, brilho dourado suave atrás do Carlos, títulos em serifa elegante.

Versão atual: v4 "Bronze e Floresta" (06/12/2026), escolhida pelo Carlos.

## Cores

### Fundo

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#130F0C` | Fundo da página (quase preto, quente) |
| `--bg-2` | `#1B1511` | Superfícies um pouco mais claras |
| `--sand` / `--sand-2` | `#D9C0A2` / `#E6D3BC` | **Telas claras** (marrom bem claro): Projetos, Sobre e rodapé |
| Ritmo das telas | escura → clara → escura → clara → escura → clara | Hero escuro, Projetos clara, Metodologia escura, Sobre clara, Contato escura, rodapé claro |
| Passagens entre telas | degradê com curva suave (11 pontos, *smoothstep*): escuro → `#D9C0A2` em 200px no topo das telas claras; `#E6D3BC` → escuro em 240px no topo das telas escuras | Nas duas direções, sem linha na emenda; a primeira tela clara começa transparente para emendar com o fundo do hero |
| Títulos das seções | rótulo mono 13.5px (15px e peso 700 no computador), espaçamento `.24em`, traço de 44px; `h2` `clamp(46px, 5.6vw, 84px)` (contato até 92px); no computador `h2` peso 600, `clamp(56px, 6.2vw, 96px)` (contato até 104px) | Títulos marcantes |
| Altura das seções (computador) | cada seção tem pelo menos uma tela (`min-height:100svh`), conteúdo centralizado na vertical, 300px acima (fora do degradê) e 110px abaixo | Conteúdo no meio da parte lisa, longe da emenda |
| Texto nas telas claras | tinta `#1A110A`, secundário `#2E2017`, apagado `#3D2B1F`, bronze `#6B4224`, verde `#2F5D46`; texto corrido em peso 500 | Bem presente sobre o marrom claro (o Carlos achou o anterior apagado); degradê do título `#6B4224 → #24503A`. Cartões de projeto continuam escuros por cima |
| Brilho de fundo | `radial-gradient(… rgba(120,78,42,.28) …)` | Luz quente do lado da foto |
| Vinheta | `inset 0 0 180px rgba(0,0,0,.65)` | Escurece as bordas da tela |
| Linhas diagonais | `rgba(201,154,106,.035)` a cada 120px | Textura sutil |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#F1E6D6` | Texto principal (creme) |
| `--ink-2` | `#CDBFAE` | Texto secundário, menu |
| `--muted` | `#9C8B78` | Legendas, etiquetas |

### Marca

| Token | Valor | Uso |
|---|---|---|
| `--bronze` | `#C49065` | **Principal.** Rótulos, menu ativo, ícones das redes, contorno do botão do topo |
| `--bronze-dark` | `#8A5E3B` | Apoio |
| `--brown` | `#7A4E2D` | Marrom couro (reserva para superfícies) |
| Botão principal | `linear-gradient(100deg, #D2A273, #B07D52)` com texto `#1A120C` | "Vamos conversar" |
| `--line` | `rgba(201,154,106,.18)` | Linhas finas, divisória do header, etiquetas |
| `--line-strong` | `rgba(201,154,106,.38)` | Contornos de botões e ícones |
| `--green` | `#2F5D46` | **Destaque (preenchimento).** Números das fases no anel |
| `--green-text` | `#8CC0A0` | **Destaque (texto/brilho).** Cargo digitando, ponto do menu, "Disponível", ponto do logo |
| `--grad` | `linear-gradient(100deg, #D9A877 0%, #B98A5E 45%, #8CC0A0 100%)` | "Porto", anel do ciclo, fases na frente do anel |

**Proibido:** laranja vivo, rosa, lilás, azul, fundo claro no topo, esferas ou círculos decorativos atrás do Carlos.

**Proporção:** fundo escuro domina; bronze em detalhes; verde só como pontos de destaque. O foco é a foto do Carlos.

## Tipografia

| Papel | Fonte | Estilo |
|---|---|---|
| Títulos (`h1`, `h2`) | **Cormorant Garamond** 500 | h1 `clamp(48px, min(6.6vw, 12vh), 104px)`; destaque em itálico ("Porto") |
| Palavras do anel | Cormorant Garamond 600 | 14.5px (10.5px no celular), CAIXA ALTA, espaçamento `.07em`, sempre com o degradê `--grad`; tamanho muda com a perspectiva (longe ~0.68×, perto ~1.32×) |
| Texto | **Inter** 400/500/600 | 15–17.5px, altura de linha 1.6 |
| Menu, botões, etiquetas | Inter 500/600 | 11.5–12.5px, CAIXA ALTA, espaçamento `.14em` |
| Rótulos, cargo, números | **JetBrains Mono** 500 | 10.5–16px, CAIXA ALTA, espaçamento `.12–.2em` |

## Forma

| Item | Valor |
|---|---|
| Botões, etiquetas, menu mobile | Totalmente arredondados (`999px`) |
| Logo "CP" | Serifa dentro de um círculo com contorno bronze e ponto verde |
| Ícones das redes | Círculos com contorno bronze |
| Linhas | 1px, bronze translúcido |

## Movimento

| Token | Valor | Uso |
|---|---|---|
| `--ease` | `cubic-bezier(.22,1,.36,1)` | Tudo que entra ou muda |
| `--t-fast` | `180ms` | Hover |
| `--t-med` | `600ms` | Entrada de elementos |
| Giro do anel | ~33s por volta | Fases da metodologia |
| Brilho de fundo | 9s, respira | Luz atrás do Carlos |

Com `prefers-reduced-motion`, tudo para e o conteúdo fica estático.

## Foto

`assets/carlos-porto-recorte.webp`: recortada, sem fundo e sem moldura, apoiada na base da tela, com brilho dourado atrás, contorno de luz suave e sombra no chão.

## Layout do topo

Header + ferramentas + hero ocupam exatamente a primeira tela (`.screen`, `100svh`); as seções seguintes aparecem rolando abaixo, entrando de leve ao surgir na tela. Header sem caixa: só uma linha fina embaixo. Em telas baixas somem primeiro as etiquetas e depois o parágrafo. No celular o texto fica em cima e o Carlos embaixo.

## Metodologia (anel na diagonal)

Um anel inclinado na diagonal (sobe da esquerda para a direita) atravessa o Carlos na altura do peito e ocupa boa parte da área da foto. A metade de trás passa atrás dele e a da frente passa na frente. Sem setas. As fases giram pelo anel:

1. **Diagnóstico**: mapeamento, identificação, avaliação, indicadores
2. **Estruturação**: processos, riscos, prioridades, plano
3. **Construção**: dados, automação, dashboards
4. **Implantação**: treinamento, rotina, gestão da mudança
5. **Evolução**: monitoramento, KPIs, melhoria contínua

## Cores de destaque das páginas Serviços e Portfólio (07/12/2026)

O Carlos pediu mais cor e destaques fortes nessas duas páginas. Cada cartão recebe uma cor de destaque, sempre dentro da paleta (nada de laranja vivo, azul, rosa ou lilás):

| Nome | Cor | Clara | Uso |
|---|---|---|---|
| `bronze` | `#C9824F` | `#E0A06A` | faixa do cartão, ícone, botão preenchido, caixa "Você recebe" |
| `ouro` | `#D9A877` | `#F0C894` | idem; selo "Mais procurado" / "Projeto em destaque" (dourado → verde) |
| `verde` | `#5FA37E` | `#8CC0A0` | idem |

Palavras-chave grifadas com marca-texto suave (`.hl`). Estilos em `assets/paginas.css`.

## Blog: tema "papel" (07/12/2026)

Página clara para leitura longa (pedido do Carlos: "como um livro", cuidado com as cores). Só no blog.

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#F3EADC` | fundo da página |
| `--page` | `#FBF6EE` | cabeçalho flutuante, fundos claros |
| `--card` | `#FAF4EA` | cartões e quadros da barra lateral (borda `rgba(90,60,35,.14)`) |
| `--ink` | `#2A1E15` | texto (contraste acima de 12:1 sobre a folha) |
| `--ink-2` / `--muted` | `#45362A` / `#6E5A49` | textos secundários |
| `--bronze` | `#8A5530` | capitular, ornamentos, links de navegação |
| verde | `#2F5D46` | links dentro do texto, rótulo "Mais recente", etiqueta "Exemplo" |
| Capas desenhadas | degradês escuros bronze/verde (`#3A2A1E`→`#8A5530`, `#1F3A2C`→`#2F5D46`…) | capa dos textos sem imagem |
| Fonte de leitura | **Source Serif 4**, 19px / 1,8 (18px no celular), até ~68 caracteres por linha | texto corrido dos artigos |

Layout: duas colunas (conteúdo + barra lateral de 320px), uma coluna abaixo de 900px.
