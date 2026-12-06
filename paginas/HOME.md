# Página Home: Carlos Porto

Documento da página inicial (`index.html`). Leia junto com `DESIGN-TOKENS.md` (cores, fontes, movimento) e a skill `.claude/skills/identidade-carlos-porto/SKILL.md` (regras de identidade). Pendências gerais em `PENDENCIAS.md`.

Site: https://caduanalista.github.io/portfolio-site/ (GitHub Pages, cada push na `main` publica).
Repositório: github.com/CaduAnalista/portfolio-site. Pasta no PC do Carlos: `C:\Users\Pichau\OneDrive\Desktop\Portifólio-site` (rodar `git pull` depois de cada publicação).

## Estrutura da Home

| # | Bloco | Status |
|---|---|---|
| 1 | Cabeçalho | ✅ Pronto e aprovado (06/12/2026) |
| 2 | Hero | ✅ Pronto e aprovado (06/12/2026) |
| 3 | Seção 1 | ⏳ A definir com o Carlos |
| 4 | Seção 2 | ⏳ A definir com o Carlos |
| 5 | CTA | ⏳ A definir |
| 6 | Footer | ⏳ A definir |

Hoje header + hero ocupam exatamente uma tela, sem rolagem (`html,body{height:100svh;overflow:hidden}`). **Quando as seções entrarem, essa trava precisa sair**: o hero continua ocupando uma tela cheia (`min-height:100svh`) e o resto rola abaixo.

## Cabeçalho (pronto)

- Sem caixa, só uma linha fina de bronze embaixo.
- Logo: "CP" em serifa dentro de um círculo com contorno bronze e ponto verde; ao lado "CARLOS PORTO" e "ANALISTA · DEV · GESTOR".
- Menu em caixa alta: Início, Sobre, Serviços, Metodologia, Projetos, Contato (âncoras ainda sem destino).
- Botão "Vamos conversar" com contorno bronze. No celular vira menu sanduíche.

## Hero (pronto)

- Esquerda: "OLÁ, EU SOU", **Carlos *Porto*** (serifa, "Porto" em itálico com degradê bronze → verde), cargo digitando (Analista de Dados / Desenvolvedor / Gestor de Processos), frase para gestores, botões "Vamos conversar" (bronze) e "Ver projetos" (contorno).
- **Ferramentas** (computador): faixa logo abaixo da linha do cabeçalho, da largura da linha, com o rótulo "FERRAMENTAS" à esquerda (some entre 861 e 1180px) e as etiquetas distribuídas até a ponta. Saíram de baixo dos botões. Lista: Power BI (ponto verde), Excel Avançado, Python, Análise de Dados, HTML e CSS, Pacote Office, Bitrix, RD Station.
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
