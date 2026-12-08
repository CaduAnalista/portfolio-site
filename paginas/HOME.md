# Página Home: Carlos Porto

Documento da página inicial (`index.html`). Leia junto com `DESIGN-TOKENS.md` (cores, fontes, movimento) e a skill `.claude/skills/identidade-carlos-porto/SKILL.md` (regras de identidade). Pendências gerais em `PENDENCIAS.md`.

Site: https://caduanalista.github.io/portfolio-site/ (GitHub Pages, cada push na `main` publica).
Repositório: github.com/CaduAnalista/portfolio-site. Pasta no PC do Carlos: `C:\Users\Pichau\OneDrive\Desktop\Portifólio-site` (rodar `git pull` depois de cada publicação).

## Estrutura da Home

| # | Bloco | Status |
|---|---|---|
| 1 | Cabeçalho | ✅ Pronto e aprovado (06/12/2026) |
| 2 | Hero | ✅ Pronto e aprovado (06/12/2026) |
| 3 | Seção 1: Projetos (`#projetos`) | 🟡 Montada com 3 exemplos ilustrativos (marcados "Exemplo"), aguardando projetos reais |
| 4 | Seção 2: Metodologia (`#metodo`) | 🟡 Montada, aguardando OK |
| 5 | Sobre (`#sobre`) | 🟡 Montada, aguardando OK |
| 6 | CTA (`#contato`) | 🟡 Montada, aguardando OK |
| 7 | Footer | 🟡 Montado, aguardando OK |

A trava de rolagem saiu: header + ferramentas + hero ficam dentro de `.screen` (exatamente uma tela) e as seções rolam abaixo.

## Seções abaixo do hero

- **Ritmo escuro / claro (pedido do Carlos):** cabeçalho + hero escuros → **Projetos clara** → **Metodologia escura** → **Sobre clara** → **Contato escura** → **rodapé claro**. Cada tela clara nasce escura e clareia em degradê até um marrom bem claro (`#D9C0A2` → `#E6D3BC`), com texto escuro; cada tela escura nasce clara e escurece em degradê. As duas passagens são suaves, sem linha na emenda. No computador, cada seção ocupa pelo menos uma tela, com o título e o conteúdo **fora do degradê**, no meio da parte lisa; títulos mais grossos e maiores, para ficarem marcantes. Nas telas claras, subtítulos, textos e rodapé ficaram mais escuros e um pouco mais grossos, para não parecerem apagados. No rodapé, o "Voltar ao topo" fica um pouco à esquerda, livre do WhatsApp flutuante. No celular vale o mesmo: título fora do degradê (cada seção com pelo menos uma tela) e rodapé com espaço embaixo para o WhatsApp não cobrir o "Voltar ao topo". Ao rolar, rótulo, título e texto de cada seção entram em cascata, bem devagar (cerca de 1,6 s), subindo e saindo de um leve desfoque; os cartões de projeto entram um depois do outro e as fases da metodologia também. Na faixa de ferramentas do celular, o último item (RD Station) fica livre do esfumaçado ao arrastar até o fim. Cada seção entra de leve (sobe e aparece) ao chegar na tela.
- **WhatsApp flutuante:** círculo verde com o símbolo do WhatsApp fixo no canto inferior direito. No computador, só aparece depois que cabeçalho + hero saem da tela (para não poluir a primeira tela) e some de novo ao voltar ao topo. **No celular fica sempre fixo na tela**, desde a abertura (toma o lugar do círculo que ficava ao lado do "Ver projetos"); some só com o menu aberto.
- **Páginas novas (07/12/2026):** no menu, "Serviços" abre `servicos.html` e "Projetos" abre `portfolio.html`; o rodapé ganhou "Serviços" e "Portfólio". Embaixo dos cartões de Projetos da Home entraram os botões "Ver portfólio completo" e "Ver serviços". Ver `paginas/SERVICOS.md` e `paginas/PORTFOLIO.md`.
- **Blog no menu (07/12/2026):** o cabeçalho de todas as páginas ganhou "Blog" (entre Projetos e Contato) e o rodapé também. Ver `paginas/BLOG.md`.
- **Links do menu (Projetos, Metodologia, Sobre, Contato):** param já com o título da seção perto do topo da tela, pulando a faixa do degradê (antes paravam no começo do degradê e a seção parecia cortada).
- **Voltar ao topo / Início:** levam ao topo da primeira tela (cabeçalho + hero), não só ao hero.
- **Projetos:** "O que eu *entrego*". 3 cartões **de exemplo** (etiqueta verde "Exemplo" e aviso no texto de que são ilustrativos): Painel de metas e vendas (barras + linha subindo), Processo organizado de ponta a ponta (fluxo com ponto andando), Relatórios que se montam sozinhos (planilhas virando relatório). Sem números, clientes ou resultados. Trocar pelos reais quando o Carlos tiver.
- **Metodologia:** "Do diagnóstico à *evolução*". Lista das 5 fases (mesmas do anel, com sub-itens) + gráfico ilustrativo animado: linha em degradê se desenha, barras sobem e "respiram", e a fase ativa acende no gráfico e na lista a cada 2,6s (passar o mouse ou tocar escolhe a fase).
- **Sobre:** "Gestão e dados *no mesmo lugar*". Texto com formação (Administração), curso (Ciência de Dados e IA) e foco em gestores, mais 3 cartões: Formação, Cursando, Atuação.
- **CTA:** "Vamos organizar a *sua gestão*?" com "Chamar no WhatsApp" e "Enviar e-mail".
- **Rodapé:** logo, frase, navegação, contatos (WhatsApp, e-mail carlosdatascience21@gmail.com, Instagram, LinkedIn, GitHub), © 2026 e "Voltar ao topo". O número do WhatsApp não aparece escrito, só no link.

## Cabeçalho (pronto)

- Sem caixa, só uma linha fina de bronze embaixo.
- Logo: "CP" em serifa dentro de um círculo com contorno bronze e ponto verde; ao lado "CARLOS PORTO" e "ANALISTA · DEV · GESTOR".
- Menu em caixa alta: Início, Sobre, Serviços, Metodologia, Projetos, Contato (âncoras ainda sem destino).
- Sem botão "Vamos conversar" (saiu a pedido do Carlos em 07/12/2026); os itens do menu ficam alinhados à direita, longe da logo. O item da página atual fica com **fundo bronze bem clarinho** (pílula arredondada, no lugar do pontinho verde); na Home ele acompanha a seção que está na tela (Início, Metodologia, Sobre, Contato). No celular vira menu sanduíche. Vale para todas as páginas.

## Hero (pronto)

- Esquerda: "OLÁ, EU SOU", **Carlos *Porto*** (serifa, "Porto" em itálico com degradê bronze → verde), cargo digitando (Analista de Dados / Desenvolvedor / Gestor de Processos), frase para gestores, botões "Vamos conversar" (bronze, abre o WhatsApp direto, assim como o "Vamos conversar" do cabeçalho) e "Ver projetos" (contorno).
- **Ferramentas** (computador): faixa logo abaixo da linha do cabeçalho, da largura da linha, com o rótulo "FERRAMENTAS" à esquerda (some entre 861 e 1180px) e as etiquetas distribuídas até a ponta, **pequenas e discretas** (10.5px, texto apagado, contorno fino), porque não são o texto principal. Saíram de baixo dos botões. Lista: Power BI (ponto verde), Excel Avançado, Python, Análise de Dados, HTML e CSS, Pacote Office, Bitrix, RD Station.
- Redes (WhatsApp, Instagram, GitHub, LinkedIn) em círculos. O "Disponível para novos projetos" saiu (pedido do Carlos).
- Direita: foto recortada (`assets/carlos-porto-recorte.webp`), brilho dourado atrás, anel 3D na diagonal atravessando o Carlos com as 5 fases da metodologia girando (Diagnóstico, Estruturação, Construção, Implantação, Evolução). Sem setas, sem esferas, sem cartões. As fases ficam em CAIXA ALTA, andam em cima da linha do anel (o anel se ajusta ao tamanho da tela para elas caberem) e crescem quando vêm para a frente e diminuem quando vão para trás, com o degradê bronze → verde o tempo todo.

### Hero no celular (até 860px), ordem de leitura

1. Cabeçalho. Instagram, GitHub e LinkedIn ficam **dentro do menu sanduíche**. O menu abre **por cima do hero** (sem empurrar nada): o painel nasce do ícone de três barras e se espalha em círculo, com brilho bronze em degradê, e os itens entram um a um; ao fechar, volta para o ícone. O resto da tela fica escurecido e desfocado; tocar no fundo fecha o menu.
2. **Ferramentas em faixa** logo abaixo do cabeçalho, **paradas**: o visitante arrasta com o dedo para ver as outras.
3. Ao abrir o site, "Olá, eu sou", o nome e a frase aparecem **sendo digitados de cima para baixo** (cerca de 5 s) e depois ficam parados; o espaço fica reservado para a foto não pular. Com `prefers-reduced-motion`, aparecem prontos. "Olá, eu sou", **Carlos *Porto*** (sem o cargo digitando) e frase curta em CAIXA ALTA, ocupando toda a largura: "Organizo os processos da sua empresa e crio **dashboards** que mostram onde agir. **Menos achismo, mais decisão.**"
4. Foto menor (80% da área), um pouco acima do rodapé da tela, com o anel. No celular o anel é um pouco menos inclinado e mais aberto, as etiquetas são menores, a da frente fica por cima das outras e cada fase some de leve ao passar pela lateral (onde passa de trás para a frente do Carlos), para não "pular" por cima do corpo.
5. Depois da foto: botão **"Ver projetos →"** grande (60px de altura, contorno bronze, à esquerda) e **círculo verde só com o símbolo do WhatsApp** no canto inferior direito.

No celular saem os botões "Vamos conversar" / "Ver projetos" do meio e as redes soltas. No computador nada mudou.

## Ideias combinadas para depois

- **Ferramentas clicáveis com certificado:** cada etiqueta vira um botão; ao clicar, abre o certificado daquela ferramenta (modal). No futuro, manter só as melhores. Precisa dos arquivos dos certificados.
- SQL entra quando o Carlos aprender. Cursos de gestão entram só depois de concluídos.
- Formação (Administração de Empresas) vai para a seção Sobre.

## O que o Carlos aprovou e o que não quer

- Gostou: fundo escuro quente com bronze (referência "Leo Mercer"), serifa elegante, anel na diagonal, botões arredondados, verde como destaque.
- Não quer: rosa, laranja vivo, azul, esferas de vidro, círculos atrás dele, cartões flutuando sobre a foto, setas no anel, rolagem no topo.

## Como trabalhamos

- Um bloco por vez. Mostrar print (computador e celular) antes de publicar; publicar só com o OK do Carlos.
- Nunca publicar telefone, e-mail, idade ou cidade do currículo. Nunca inventar números, clientes ou depoimentos.
- Esta conversa é só da Home. Assunto de outra página (ex.: Portfólio) vai para a conversa daquela página.
