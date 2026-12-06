---
name: identidade-carlos-porto
description: Regras de identidade visual e de conteúdo do site Carlos Porto. Use antes de criar ou alterar qualquer seção, cor, fonte, texto ou animação do portfólio.
---

# Identidade do site Carlos Porto

Antes de mexer em qualquer coisa visual, leia `DESIGN-TOKENS.md` na raiz do repositório. Ele é a fonte da verdade.

## Quem é

- Nome no site: **Carlos Porto**. Não usar "Carlos Chames" nem outro nome.
- Atua como **analista, desenvolvedor e gestor**.
- Estuda Ciência de Dados e IA (2º período). Formação: Administração de Empresas (vai para a futura seção Sobre).
- Cursos ainda em andamento ficam **fora do site** até serem concluídos.
- Público principal: **gestores que querem dashboards** e processos organizados para decidir com segurança.
- Tom: profissional e próximo, direto, sem jargão vazio. Português do Brasil.
- Nunca inventar números, clientes, depoimentos ou resultados. Se faltar dado, use texto neutro e anote em `PENDENCIAS.md`.
- Só mostrar ferramentas e cursos que o Carlos já domina ou concluiu (lista atual no hero e em `PENDENCIAS.md`). Nunca publicar telefone, e-mail, idade ou cidade do currículo.

## Visual

- Clima "Bronze e Floresta": fundo escuro quente `#130F0C`, texto creme `#F1E6D6`, **bronze `#C49065` como cor principal**, verde (`#2F5D46` preenchimento, `#8CC0A0` texto/brilho) como destaque pontual. Brilho dourado suave atrás do Carlos, linhas finas de bronze. **Nada de laranja vivo, rosa, lilás, azul ou fundo claro.**
- Gradiente da marca: bronze → verde sálvia (`--grad`), com parcimônia ("Porto" em itálico, anel do ciclo).
- **O foco é o Carlos.** Foto recortada, sem moldura, grande. Nenhum cartão, esfera ou círculo decorativo atrás ou sobre ele; o único elemento é o anel da metodologia na diagonal.
- Sem identidade de prisma, triângulo ou qualquer coisa que lembre o PRISMA. Símbolo do site: monograma **CP** em serifa dentro de um círculo com contorno bronze e ponto verde.
- Fontes: Cormorant Garamond (títulos e palavras do anel, destaque em itálico), Inter (texto, menu e botões em caixa alta), JetBrains Mono (rótulos, cargo, números).
- Botões, etiquetas e ícones **arredondados** (pílula/círculo), com contorno fino de bronze; botão principal em bronze com texto escuro.
- Header sem caixa, só uma linha fina embaixo; menu em caixa alta espaçada.
- Toque gamer sutil: rótulos mono, números de fase, anel 3D girando. Nada de pixel art, neon exagerado, fonte de jogo ou esferas de vidro.
- Header + hero cabem numa tela só, sem rolagem, em qualquer tamanho de tela.
- Dashboards se mexendo: barras e linhas que sobem devagar, em loop calmo.

## Movimento

- Easing `--ease`, entradas de ~600ms, hovers de ~180ms.
- Movimentos lentos e contínuos (flutuar, girar devagar). Nada piscando rápido.
- Sempre respeitar `prefers-reduced-motion: reduce` (parar animações).

## Estrutura e código

- Site estático: `index.html` com CSS e JS embutidos, imagens em `assets/`. Sem build.
- Publicado no GitHub Pages: cada push na `main` atualiza o site.
- Responsivo de 360px a 1440px. Testar no celular: nada pode vazar na horizontal.
- Acessibilidade: textos alternativos, `aria-label` em ícones, foco visível, contraste AA.
- A versão antiga fica em `versoes/v1.html` só como referência; não copiar dela cores nem o prisma.

## Metodologia (ciclo 3D girando ao redor do Carlos no hero; pode virar seção própria)

1. Diagnóstico: mapeamento, identificação, avaliação, indicadores
2. Estruturação: processos, riscos, prioridades, plano
3. Construção: dados, automação, dashboards
4. Implantação: treinamento, rotina, gestão da mudança
5. Evolução: monitoramento, KPIs, melhoria contínua

## Processo de trabalho com o Carlos

- Uma seção por vez. Mostrar o resultado (print ou link do Pages) e perguntar antes de seguir para a próxima.
- Links de redes e contato provisórios ficam marcados com `#TODO` e listados em `PENDENCIAS.md`.
- Mudou cor, fonte ou regra? Atualizar `DESIGN-TOKENS.md` e esta skill no mesmo commit.
