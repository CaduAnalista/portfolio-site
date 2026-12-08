/* =====================================================================
   PORTFÓLIO — é só editar esta lista para mudar a página portfolio.html
   ---------------------------------------------------------------------
   Cada projeto tem:
     titulo      : nome do projeto
     categoria   : "Dashboards" | "Processos" | "Automação" (vira filtro)
     resumo      : 1 frase que aparece no cartão
     desafio     : qual era o problema
     solucao     : o que foi feito
     entrega     : o que o cliente passou a ter
     ferramentas : etiquetas
     visual      : desenho animado do cartão: "barras" | "fluxo" | "planilhas" | "kpis" | "funil" | "tabela"
     imagem      : (opcional) caminho de uma imagem real, ex.: "assets/portfolio/painel-vendas.webp".
                   Se tiver imagem, ela aparece no lugar do desenho.
     cor         : "bronze" | "ouro" | "verde"
     destaque    : true = projeto principal no topo da página (só o primeiro com true vira o grande)
     exemplo     : true = mostra a etiqueta "Exemplo". Troque para false nos projetos reais.
     link        : (opcional) endereço para ver o projeto (GitHub, vídeo, site). Deixe "" se não tiver.
   Para tirar um projeto, apague o bloco { ... } dele.
   ===================================================================== */
window.PORTFOLIO = [
  {
    titulo: "Painel de metas e vendas",
    categoria: "Dashboards",
    resumo: "Metas, funil e resultado de cada equipe num só painel, atualizado sem copiar e colar planilha.",
    desafio: "As metas ficavam espalhadas em planilhas diferentes e o gestor só via o resultado no fim do mês.",
    solucao: "Painel único com metas, realizado e tendência por equipe, puxando os dados direto das planilhas.",
    entrega: "O gestor acompanha a semana em poucos minutos e age antes de o mês fechar.",
    ferramentas: ["Power BI", "Excel Avançado", "Análise de Dados"],
    visual: "barras",
    imagem: "",
    cor: "ouro",
    destaque: true,
    exemplo: true,
    link: ""
  },
  {
    titulo: "Processo organizado de ponta a ponta",
    categoria: "Processos",
    resumo: "Cada etapa com responsável, prazo e alerta. A equipe sabe o que fazer e o gestor vê onde está travando.",
    desafio: "Pedidos se perdiam entre setores e ninguém sabia em que etapa cada um estava.",
    solucao: "Mapeamento do fluxo, definição de responsáveis e montagem das etapas no CRM com alertas.",
    entrega: "Visão clara de cada pedido, do começo ao fim, e menos retrabalho.",
    ferramentas: ["Bitrix", "RD Station", "Pacote Office"],
    visual: "fluxo",
    imagem: "",
    cor: "verde",
    destaque: false,
    exemplo: true,
    link: ""
  },
  {
    titulo: "Relatórios que se montam sozinhos",
    categoria: "Automação",
    resumo: "Dados de várias planilhas juntados automaticamente num relatório pronto para a reunião.",
    desafio: "Toda semana alguém passava horas juntando planilhas para montar o mesmo relatório.",
    solucao: "Rotina em Python que lê as planilhas, junta os dados e gera o relatório pronto.",
    entrega: "Relatório no mesmo formato toda semana, sem trabalho manual.",
    ferramentas: ["Python", "Excel Avançado"],
    visual: "planilhas",
    imagem: "",
    cor: "bronze",
    destaque: false,
    exemplo: true,
    link: ""
  },
  {
    titulo: "Indicadores da operação",
    categoria: "Dashboards",
    resumo: "Os principais indicadores da operação lado a lado, com a tendência de cada um.",
    desafio: "Cada área media de um jeito e as reuniões viravam discussão sobre qual número estava certo.",
    solucao: "Definição dos indicadores junto com os gestores e um painel único para todas as áreas.",
    entrega: "Todo mundo olhando para o mesmo número, com a mesma regra.",
    ferramentas: ["Power BI", "Análise de Dados"],
    visual: "kpis",
    imagem: "",
    cor: "verde",
    destaque: false,
    exemplo: true,
    link: ""
  },
  {
    titulo: "Funil comercial no CRM",
    categoria: "Processos",
    resumo: "Do primeiro contato ao fechamento, cada oportunidade no lugar certo do funil.",
    desafio: "Os contatos ficavam no WhatsApp de cada vendedor e muitos eram esquecidos.",
    solucao: "Funil montado no CRM com etapas, tarefas e lembretes automáticos para a equipe.",
    entrega: "Nenhum contato perdido e o gestor vendo o funil inteiro.",
    ferramentas: ["RD Station", "Bitrix"],
    visual: "funil",
    imagem: "",
    cor: "ouro",
    destaque: false,
    exemplo: true,
    link: ""
  },
  {
    titulo: "Planilha de controle com alertas",
    categoria: "Automação",
    resumo: "Controle em Excel que avisa sozinho o que está atrasado ou fora do esperado.",
    desafio: "Prazos e pendências só eram percebidos quando já tinham virado problema.",
    solucao: "Planilha padronizada com regras que destacam atrasos e itens fora do padrão.",
    entrega: "A equipe vê na hora o que precisa de atenção.",
    ferramentas: ["Excel Avançado", "Pacote Office"],
    visual: "tabela",
    imagem: "",
    cor: "bronze",
    destaque: false,
    exemplo: true,
    link: ""
  }
];
