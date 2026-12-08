/* =====================================================================
   SERVIÇOS — é só editar esta lista para mudar a página servicos.html
   ---------------------------------------------------------------------
   Cada serviço tem:
     titulo     : nome do serviço
     paraQuem   : frase curta em cima (aparece em caixa alta)
     descricao  : 1 ou 2 frases explicando o serviço
     entregas   : lista do que o cliente recebe
     ferramentas: etiquetas pequenas no fim do cartão
     icone      : "painel" | "processo" | "automacao"
     cor        : "bronze" | "ouro" | "verde"
     destaque   : true para o cartão com selo "Mais procurado" (deixe só um)
     mensagem   : texto que já vem escrito no WhatsApp ao clicar no botão
   Para tirar um serviço, apague o bloco { ... } dele.
   ===================================================================== */
window.SERVICOS = [
  {
    titulo: "Dashboards e indicadores",
    paraQuem: "Para quem decide no escuro",
    descricao: "Transformo planilhas e sistemas soltos em um painel claro, com os indicadores que importam para o seu negócio.",
    entregas: [
      "Painel em Power BI ou Excel com os números do dia a dia",
      "Indicadores definidos junto com você",
      "Atualização simples, sem copiar e colar",
      "Explicação de como ler e usar o painel"
    ],
    ferramentas: ["Power BI", "Excel Avançado", "Análise de Dados"],
    icone: "painel",
    cor: "ouro",
    destaque: true,
    mensagem: "Olá, Carlos! Vim pelo site e tenho interesse em Dashboards e indicadores."
  },
  {
    titulo: "Processos organizados",
    paraQuem: "Para quem vive apagando incêndio",
    descricao: "Mapeio como o trabalho acontece hoje, organizo as etapas e deixo claro quem faz o quê, quando e como.",
    entregas: [
      "Mapa do processo atual e do processo novo",
      "Etapas com responsável, prazo e alerta",
      "Fluxo montado no CRM (Bitrix ou RD Station)",
      "Rotina simples para a equipe seguir"
    ],
    ferramentas: ["Bitrix", "RD Station", "Pacote Office"],
    icone: "processo",
    cor: "verde",
    destaque: false,
    mensagem: "Olá, Carlos! Vim pelo site e tenho interesse em organizar os processos da minha empresa."
  },
  {
    titulo: "Automação de relatórios",
    paraQuem: "Para quem perde horas com planilha",
    descricao: "Junto dados de várias planilhas e fontes num relatório que se monta sozinho, pronto para a reunião.",
    entregas: [
      "Relatório automático a partir das suas planilhas",
      "Menos trabalho manual e menos erro de digitação",
      "Planilhas padronizadas e fáceis de manter",
      "Passo a passo para atualizar quando quiser"
    ],
    ferramentas: ["Python", "Excel Avançado"],
    icone: "automacao",
    cor: "bronze",
    destaque: false,
    mensagem: "Olá, Carlos! Vim pelo site e tenho interesse em Automação de relatórios."
  }
];
