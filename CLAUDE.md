# Site-portfólio de Carlos Porto

Leia este arquivo inteiro antes de qualquer coisa. Depois leia, nesta ordem:

1. `DESIGN-TOKENS.md`: cores, fontes, forma e movimento (fonte da verdade do visual).
2. `.claude/skills/identidade-carlos-porto/SKILL.md`: regras de identidade e de conteúdo.
3. `paginas/HOME.md`: tudo que foi decidido sobre a página inicial.
4. `PENDENCIAS.md`: o que ainda falta.

Responda sempre em **português do Brasil**.

## Quem é o Carlos

- Nome no site: **Carlos Porto** (nunca "Carlos Chames" nem outro nome).
- Atua como **analista, desenvolvedor e gestor**.
- Cursa **Ciência de Dados e IA (2º período)**.
- Faz cursos de gestão (riscos, processos, gestão organizacional, mediação de conflitos). **Ainda em andamento: ficam fora do site** até serem concluídos.
- Formação: Administração de Empresas (vai para a futura seção Sobre).
- Do currículo, o site mostra **só as ferramentas**. Nunca publicar telefone, e-mail, idade ou cidade.
- Nunca inventar números, clientes, depoimentos, projetos ou resultados. Se faltar dado, use texto neutro e anote em `PENDENCIAS.md`.

## Tom e público

- Profissional, mas próximo. Direto, sem jargão vazio.
- Público principal: **gestores que querem dashboards** e processos organizados para decidir com segurança.

## Identidade aprovada ("Bronze e Floresta")

- Fundo escuro quente (`#130F0C`), estilo da referência "Leo Mercer", com brilho bronze suave atrás do Carlos.
- Bronze `#C49065` é a cor principal; verde (`#2F5D46` / `#8CC0A0`) só como destaque pontual; texto creme `#F1E6D6`.
- Títulos em serifa (Cormorant Garamond), "Porto" em itálico com degradê bronze → verde. Texto em Inter, rótulos em JetBrains Mono.
- Botões, etiquetas e ícones arredondados, com contorno fino de bronze.
- Foto recortada dele (`assets/carlos-porto-recorte.webp`), sem moldura. O foco é o Carlos.
- **Pouca poluição visual.**

### O que ele rejeitou (não usar)

- Nada de **PRISMA** (nem prisma, triângulo ou algo que lembre a identidade antiga de `versoes/v1.html`).
- Nada de **laranja vivo, azul, rosa ou lilás**, nem fundo claro no topo.
- Nada de **esferas** de vidro, círculos decorativos atrás dele ou cartões flutuando sobre a foto.
- Nada de setas no anel da metodologia.

## Estado atual (publicado e aprovado como "perfeito")

Site: https://caduanalista.github.io/portfolio-site/ (GitHub Pages; cada push na `main` publica). Pasta no PC: `C:\Users\Pichau\OneDrive\Desktop\Portifólio-site` (rodar `git pull` depois de cada publicação).

- **Cabeçalho:** sem caixa, só linha fina bronze embaixo. Logo "CP" em serifa num círculo bronze com ponto verde, "CARLOS PORTO / ANALISTA · DEV · GESTOR". Menu: Início, Sobre, Serviços, Metodologia, Projetos, Contato (âncoras ainda sem destino). Botão "Vamos conversar". Menu sanduíche no celular.
- **Hero:** "OLÁ, EU SOU" + **Carlos *Porto***, cargo digitando (Analista de Dados / Desenvolvedor / Gestor de Processos), frase para gestores, botões "Vamos conversar" e "Ver projetos".
  - **Ferramentas** abaixo dos botões: Power BI, Excel Avançado, Python, Análise de Dados, HTML e CSS, Pacote Office, Bitrix, RD Station.
  - Redes (WhatsApp, Instagram, GitHub, LinkedIn) e "Disponível para novos projetos".
  - Foto à direita com **anel 3D na diagonal** atravessando o Carlos, com as 5 fases girando: Diagnóstico, Estruturação, Construção, Implantação, Evolução.
- Header + hero ocupam exatamente uma tela (`100svh`), sem rolagem.

## Estrutura planejada da Home

Cabeçalho ✅ · Hero ✅ · **Seção 1** ⏳ · **Seção 2** ⏳ · **CTA** ⏳ · **Footer** ⏳

- As 2 seções ainda não foram escolhidas. Opções já propostas ao Carlos: Serviços + Projetos em destaque (recomendada), Sobre + Serviços, Serviços + Metodologia, Sobre + Projetos em destaque. Projetos só com projetos reais que ele passar.
- Quando as seções entrarem, tirar a trava de rolagem (`html,body{height:100svh;overflow:hidden}`): o hero continua com `min-height:100svh` e o resto rola abaixo. Atualizar a regra "sem rolagem" na skill e no `DESIGN-TOKENS.md` no mesmo commit.

## Pendências principais

- **Links das redes** (WhatsApp, Instagram, LinkedIn) ainda provisórios (`#TODO-...`). GitHub já aponta para github.com/CaduAnalista.
- **Ferramentas clicáveis com certificado:** cada etiqueta do hero vira botão que abre o certificado (modal). Depois ficam só as melhores. Precisa dos arquivos dos certificados.
- **SQL** entra nas ferramentas quando ele aprender. Cursos de gestão só depois de concluídos.
- Confirmar nomes e sub-itens das fases da metodologia.

## Como trabalhar com o Carlos

- Ele gosta de **decidir conversando antes de construir**: faça perguntas de **múltipla escolha**, com uma opção recomendada.
- **Um bloco por vez.** Mostre **print (computador e celular)** antes de publicar e publique só com o OK dele.
- **Uma conversa por página** (ex.: "Portifólio-home" só trata da Home; Portfólio, Sobre etc. têm conversa própria). Se ele falar de outra página ou de outro assunto, **avise e indique a conversa certa**.
- Mudou cor, fonte ou regra? Atualize `DESIGN-TOKENS.md` e a skill no mesmo commit. Mudou algo da Home? Atualize `paginas/HOME.md`.

## Código

- Site estático: `index.html` com CSS e JS embutidos, imagens em `assets/`. Sem build.
- Responsivo de 360px a 1440px, sem vazamento horizontal no celular.
- Acessibilidade: textos alternativos, `aria-label` nos ícones, foco visível, contraste AA, `prefers-reduced-motion` respeitado.
- `versoes/v1.html` é só referência antiga; não copiar cores nem o prisma.
