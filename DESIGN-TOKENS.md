# Design tokens: Carlos Porto

Identidade visual do site. Tudo o que é cor, fonte, raio, sombra e movimento sai daqui.
Os mesmos valores estão como variáveis CSS no `:root` do `index.html`. Mudou aqui, muda lá.

**Conceito:** vidro fosco claro (calma, clareza, organização) + tons de terra e floresta (solidez, crescimento, confiança). Um toque gamer sutil: rótulos em fonte mono, "fases" e barra de progresso tipo XP.

## Cores

Paleta v3 "Couro e Floresta" (escolhida pelo Carlos em 06/12/2026): tons fechados, marrom terra como cor principal e verde como destaque. Sem laranja, sem rosa, sem azul.

### Base (fundo e superfícies)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#F5F1EB` | Fundo da página (off-white) |
| `--mist-sand` | `#E9DAC6` | Névoa areia no fundo |
| `--mist-sage` | `#D3E0D2` | Névoa sálvia (verde claro acinzentado) no fundo |
| `--mist-latte` | `#E6DACB` | Névoa café com leite no fundo |
| `--glass` | `rgba(255,255,255,.55)` | Header e superfícies de vidro |
| `--glass-strong` | `rgba(255,255,255,.8)` | Botões secundários, ícones das redes |
| `--glass-line` | `rgba(255,255,255,.9)` | Borda clara do vidro |
| `--line` | `#E4DBCF` | Divisórias |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#3A2618` | Texto principal (marrom escuro) |
| `--ink-2` | `#5A4434` | Texto secundário |
| `--muted` | `#7D6A5B` | Legendas |

### Marca

| Token | Valor | Uso |
|---|---|---|
| `--brown` | `#7A4E2D` | **Principal.** Marrom couro: botão principal, monograma, rótulos mono, etiquetas |
| `--brown-dark` | `#3A2618` | Marrom escuro de apoio |
| `--brown-soft` | `#A88463` | Marrom claro para brilhos de fundo |
| `--green` | `#2F5D46` | **Destaque.** Verde floresta: cargo digitando, setas do ciclo, ponto do menu, foco |
| `--green-soft` | `#6E9B7F` | Verde claro para orbes e brilhos |
| `--olive` | `#5B5A36` | Meio-termo do gradiente |
| `--grad` | `linear-gradient(100deg, #7A4E2D 0%, #5B5A36 50%, #2F5D46 100%)` | Sobrenome "Porto", anel do ciclo, palavras do ciclo na frente |
| `--grad-warm` | `linear-gradient(135deg, #7A4E2D, #3A2618)` | Monograma CP, números das fases, hover das redes |
| Botão principal | `linear-gradient(100deg, #7A4E2D, #5E3B22)` | "Vamos conversar" |
| Status | `#3F8F5F` | Ponto "Disponível" |

**Regra de proporção:** 80% base clara, 15% texto marrom escuro, 5% marca. O foco da tela é a foto do Carlos; nada compete com ela (sem cartões flutuando em cima dele).

### Foto

A foto é recortada, sem fundo e sem moldura (`assets/carlos-porto-recorte.webp`). Fica apoiada na base da tela, com sombra suave, brilho marrom e verde atrás, piso em perspectiva e orbes de vidro.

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
