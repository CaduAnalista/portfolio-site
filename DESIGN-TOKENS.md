# Design tokens: Carlos Porto

Identidade visual do site. Tudo o que é cor, fonte, raio, sombra e movimento sai daqui.
Os mesmos valores estão como variáveis CSS no `:root` do `index.html`. Mudou aqui, muda lá.

**Conceito:** vidro fosco claro (calma, clareza, organização) + energia de laranja vivo e azul elétrico (impacto, dados em movimento). Um toque gamer sutil: rótulos em fonte mono, "fases" e barra de progresso tipo XP.

## Cores

Paleta v2 (06/12/2026): menos rosa, mais laranja, azul, marrom e verde claro.

### Base (fundo e superfícies)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#F5F3EE` | Fundo da página (branco gelo levemente quente) |
| `--mist-sand` | `#F3DEC6` | Névoa areia no fundo |
| `--mist-blue` | `#D3E2FF` | Névoa azul no fundo |
| `--mist-mint` | `#D6F0DF` | Névoa verde claro no fundo |
| `--glass` | `rgba(255,255,255,.55)` | Header e superfícies de vidro |
| `--glass-strong` | `rgba(255,255,255,.8)` | Botões secundários, ícones das redes |
| `--glass-line` | `rgba(255,255,255,.9)` | Borda clara do vidro |
| `--line` | `#E6E1D8` | Divisórias |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#12182F` | Texto principal (azul marinho quase preto) |
| `--ink-2` | `#3B4160` | Texto secundário |
| `--muted` | `#67708C` | Legendas |

### Destaque

| Token | Valor | Uso |
|---|---|---|
| `--orange` | `#FF6A1A` | Laranja vivo: botão principal, setas, brilhos |
| `--orange-text` | `#C2410C` | Laranja para texto pequeno em fundo claro |
| `--amber` | `#F5A524` | Âmbar, ponte entre laranja e verde |
| `--brown` | `#7A4A2A` | Marrom: rótulos mono, etiquetas, monograma |
| `--green` | `#7ED9A0` | Verde claro: brilhos, orbes, detalhes |
| `--green-text` | `#15803D` | Verde para texto |
| `--blue` | `#2F6BFF` | Azul elétrico |
| `--blue-text` | `#1D4ED8` | Azul para texto (cargo digitando) |
| `--grad` | `linear-gradient(100deg, #FF6A1A 0%, #F5A524 38%, #5CC8A0 68%, #2F6BFF 100%)` | Gradiente da marca: sobrenome "Porto", anel do ciclo, palavras em destaque |
| `--grad-warm` | `linear-gradient(135deg, #FF6A1A, #7A4A2A)` | Laranja → marrom: monograma CP, números das fases, hover das redes |

**Sem rosa.** O gradiente vai do laranja ao azul passando por âmbar e verde claro.

**Regra de proporção:** 80% base clara, 15% texto marinho, 5% destaque. O foco da tela é a foto do Carlos; nada compete com ela (sem cartões flutuando em cima dele).

### Foto

A foto é recortada, sem fundo e sem moldura (`assets/carlos-porto-recorte.webp`). Fica apoiada na base da tela, com sombra suave, brilho laranja/azul/verde atrás, piso em perspectiva e orbes de vidro.

## Tipografia

| Papel | Fonte | Peso | Tamanho |
|---|---|---|---|
| Títulos (`h1`, `h2`) | **Sora** | 700 | h1 `clamp(44px, 6.2vw, 84px)`, h2 `clamp(30px, 3.6vw, 46px)` |
| Subtítulos (`h3`) | Sora | 600 | 20–24px |
| Texto | **Inter** | 400/500 | 16–18px, altura de linha 1.6 |
| Rótulos, números, "fases" | **JetBrains Mono** | 500 | 12–13px, caixa alta, espaçamento `.14em` |

Carregadas do Google Fonts. Letter-spacing dos títulos: `-0.03em`.

## Forma

| Token | Valor |
|---|---|
| `--r-sm` | `12px` (chips, botões pequenos) |
| `--r-md` | `20px` (cartões) |
| `--r-lg` | `28px` (blocos grandes, header) |
| `--r-pill` | `999px` (botões, pílulas) |
| `--shadow` | `0 20px 50px -20px rgba(30,40,90,.25)` |
| `--shadow-glow` | `0 10px 30px -8px rgba(255,106,26,.55)` (botão principal) |
| `--blur` | `18px` (backdrop do vidro) |

## Movimento

| Token | Valor | Uso |
|---|---|---|
| `--ease` | `cubic-bezier(.22,1,.36,1)` | Tudo que entra ou muda |
| `--t-fast` | `180ms` | Hover |
| `--t-med` | `600ms` | Entrada de elementos |
| Giro do ciclo | ~33s por volta | Anel da metodologia ao redor do Carlos |

Animações são suaves e lentas (flutuar, girar devagar, barras de dashboard subindo). Com `prefers-reduced-motion`, tudo para e o conteúdo fica estático.

## Layout do topo

Header + hero ocupam exatamente uma tela (`100svh`), sem rolagem. Em telas baixas somem primeiro as etiquetas de formação e depois o parágrafo. No celular o texto fica em cima e a foto embaixo, ocupando o resto da tela.

## Metodologia (ciclo 3D ao redor do Carlos)

Um anel inclinado em 3D gira na altura do meio do corpo: a metade de trás passa atrás da foto e a metade da frente passa na frente, com setas mostrando que é um ciclo. As fases giram no anel (volta completa em ~33s):

1. **Diagnóstico**: mapeamento, identificação, avaliação, indicadores
2. **Estruturação**: processos, riscos, prioridades, plano
3. **Construção**: dados, automação, dashboards
4. **Implantação**: treinamento, rotina, gestão da mudança
5. **Evolução**: monitoramento, KPIs, melhoria contínua
