/* =====================================================================
   BLOG — lista dos textos. Para publicar um texto novo:
     1) Escreva o texto num arquivo .md dentro da pasta blog/  (ex.: blog/meu-texto.md)
     2) Copie um bloco { ... } abaixo, cole no TOPO da lista e preencha:
        titulo   : título do texto
        slug     : nome curto para o endereço, sem acento e sem espaço (ex.: "meu-texto")
        arquivo  : caminho do .md (ex.: "blog/meu-texto.md")
        data     : "AAAA-MM-DD" (define a ordem e o número do capítulo)
        resumo   : 1 ou 2 frases (aparece no sumário e embaixo do título)
        frase    : (opcional) uma frase de efeito (aparece no destaque do topo)
        categoria: assunto principal (vira o menu "Categorias" da barra lateral), ex.: "Dados", "Gestão", "Processos", "Estudos"
        tags     : palavras-chave do texto (aparecem em "Tags" e também filtram)
        capa     : (opcional) imagem do texto, ex.: "blog/img/meu-texto.webp". Sem imagem, o site desenha uma capa.
        exemplo  : true só nos textos de exemplo; nos seus, false
        publicado: false esconde o texto sem apagar (rascunho)
   ===================================================================== */
window.BLOG = [
  {
    titulo: "Indicadores: como escolher os que importam",
    slug: "como-escolher-indicadores",
    arquivo: "blog/como-escolher-indicadores.md",
    data: "2026-12-07",
    resumo: "Medir tudo não ajuda ninguém. Um jeito simples de chegar aos poucos números que mostram se a empresa está no caminho.",
    frase: "Um bom indicador responde a uma pergunta que alguém precisa fazer toda semana.",
    categoria: "Dados",
    tags: ["Indicadores", "Gestão", "Dashboards"],
    capa: "",
    exemplo: true,
    publicado: true
  },
  {
    titulo: "Por que este caderno existe",
    slug: "por-que-este-caderno-existe",
    arquivo: "blog/por-que-este-caderno-existe.md",
    data: "2026-12-06",
    resumo: "Um espaço para registrar o que estou estudando sobre dados, gestão e processos, de um jeito simples de ler.",
    frase: "Aprender em voz alta ajuda quem escreve e quem lê.",
    categoria: "Estudos",
    tags: ["Aprendizado", "Dados"],
    capa: "",
    exemplo: true,
    publicado: true
  }
];
