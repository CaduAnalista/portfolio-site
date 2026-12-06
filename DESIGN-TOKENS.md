# Design tokens: Carlos Porto

Identidade visual do site. Tudo o que é cor, fonte, raio, sombra e movimento sai daqui.
Os mesmos valores estão como variáveis CSS no `:root` do `index.html`. Mudou aqui, muda lá.

**Conceito:** vidro fosco claro (calma, clareza, organização) + energia de laranja vivo e azul elétrico (impacto, dados em movimento). Um toque gamer sutil: rótulos em fonte mono, "fases" e barra de progresso tipo XP.

## Cores

### Base (fundo e superfícies)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#F3F4FA` | Fundo da página (branco gelo) |
| `--mist-lilac` | `#DCD5F7` | Névoa lilás no fundo (manchas desfocadas) |
| `--mist-blue` | `#CFE0FF` | Névoa azul no fundo |
| `--mist-orange` | `#FFDCC6` | Névoa laranja, só um toque |
| `--glass` | `rgba(255,255,255,.55)` | Cartões e header de vidro |
| `--glass-strong` | `rgba(255,255,255,.78)` | Vidro mais opaco (menu aberto, cartões com texto longo) |
| `--glass-line` | `rgba(255,255,255,.85)` | Borda clara do vidro |
| `--line` | `#E2E4F0` | Divisórias |

### Texto

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0E1430` | Texto principal (azul marinho quase preto) |
| `--ink-2` | `#3A4266` | Texto secundário |
| `--muted` | `#626A8C` | Legendas, rótulos |

### Destaque (o "bum")

| Token | Valor | Uso |
|---|---|---|
| `--orange` | `#FF6A1A` | Laranja vivo: preenchimentos, brilhos, pontos |
| `--orange-text` | `#C2410C` | Laranja para texto em fundo claro (contraste AA) |
| `--blue` | `#2F6BFF` | Azul elétrico: preenchimentos, brilhos, linhas |
| `--blue-text` | `#1D4ED8` | Azul para texto em fundo claro (contraste AA) |
| `--grad` | `linear-gradient(100deg, #FF6A1A 0%, #FF3D7F 48%, #2F6BFF 100%)` | Gradiente da marca: títulos de destaque, botão principal, anel |
| `--success` | `#16A34A` | Status "disponível" |

**Regra do gradiente:** ele passa por um rosa quente no meio (`#FF3D7F`) para não ficar acinzentado na transição laranja → azul. Se preferir direto, troque o meio por nada: `linear-gradient(100deg in oklch, #FF6A1A, #2F6BFF)`.

**Regra de proporção:** 80% base clara, 15% texto marinho, 5% destaque. O gradiente aparece em poucos lugares por tela (nome, botão principal, anel, um detalhe). Se tudo brilha, nada brilha.

### Moldura da foto

| Token | Valor | Uso |
|---|---|---|
| `--photo-bg` | `#0B0B0E` | Interior da moldura (casa com o fundo escuro da foto) |

A foto tem fundo escuro. Em vez de recortar, ela fica dentro de uma moldura em arco escura com borda em gradiente, como uma "tela" ou "portal" sobre o vidro claro. O contraste claro/escuro vira ponto focal.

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
| Ciclo de etapa | `3200ms` | Tempo de cada fase no anel da metodologia |

Animações são suaves e lentas (flutuar, girar devagar, barras de dashboard subindo). Com `prefers-reduced-motion`, tudo para e o conteúdo fica estático.

## Metodologia (anel do hero)

1. **Diagnóstico**: mapeamento, identificação, avaliação, indicadores
2. **Estruturação**: processos, riscos, prioridades, plano
3. **Construção**: dados, automação, dashboards
4. **Implantação**: treinamento, rotina, gestão da mudança
5. **Evolução**: monitoramento, KPIs, melhoria contínua
