# Página Portfólio (`portfolio.html`)

Criada em 07/12/2026, a pedido do Carlos ("bem elegante e com destaques", mais cor). 🟡 Aguardando OK. Os 6 projetos são **exemplos ilustrativos** (etiqueta "Exemplo"), até o Carlos ter os reais.

## Como atualizar (sem mexer no HTML)

Tudo vem de **`dados/portfolio.js`**: título, categoria (vira filtro sozinha), resumo, desafio, solução, entrega, ferramentas, desenho (`barras`, `fluxo`, `planilhas`, `kpis`, `funil`, `tabela`), cor (`bronze`, `ouro`, `verde`), `destaque`, `exemplo` e `link`.
- Projeto real: troque `exemplo` para `false`. Se tiver print, salve em `assets/portfolio/` e coloque o caminho em `imagem`: ele aparece no lugar do desenho.
- O primeiro com `destaque: true` vira o cartão grande do topo.
- Sem `link`, o botão vira "Quero algo assim" (WhatsApp com o nome do projeto).

## Estrutura

1. Cabeçalho igual ao da Home ("Projetos" marcado no menu).
2. Topo escuro: "Projetos em *destaque*".
3. Tela clara: projeto em destaque grande (selo dourado "Projeto em destaque", desafio / solução / entrega, botão colorido), filtros por categoria com contagem e grade de cartões. Cada cartão tem faixa e etiqueta na sua cor; clicar abre uma janela com os detalhes.
4. Contato (escuro) e rodapé (claro).
