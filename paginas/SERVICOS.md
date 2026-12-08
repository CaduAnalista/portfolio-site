# Página Serviços (`servicos.html`)

Criada em 07/12/2026, a pedido do Carlos ("três tipos de serviços", com mais cor e destaques fortes). 🟡 Aguardando OK.

## Como atualizar (sem mexer no HTML)

Tudo o que aparece nos cartões vem de **`dados/servicos.js`**: título, frase "para quem", descrição, lista "Você recebe", ferramentas, ícone, cor de destaque (`bronze`, `ouro` ou `verde`), selo "Mais procurado" (`destaque: true`) e a mensagem que já vem escrita no WhatsApp. Para tirar ou pôr um serviço, apague ou copie um bloco `{ ... }`.

## Estrutura

1. Cabeçalho igual ao da Home ("Serviços" marcado no menu).
2. Topo escuro: "Como eu posso *ajudar*", frase com os 3 serviços grifados, botões "Ver os serviços" e "Ver portfólio".
3. Tela clara: "O que eu *faço por você*" com 3 cartões escuros, cada um com faixa e ícone na sua cor, número vazado, caixa colorida "Você recebe" e botão preenchido "Quero este serviço" (abre o WhatsApp com a mensagem do serviço). O cartão "Mais procurado" fica um pouco mais alto e com contorno colorido.
4. Tela escura: "Do diagnóstico à *evolução*", as 5 fases da metodologia.
5. Contato (escuro) e rodapé (claro), iguais aos da Home.

Visual compartilhado com o Portfólio em `assets/paginas.css` e `assets/paginas.js` (a Home continua com o CSS embutido).
