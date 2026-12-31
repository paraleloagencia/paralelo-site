// Todo texto, link, número e campanha do site fica aqui.
// Para mudar um texto, altere só o que está entre aspas.

window.CONTEUDO = {
  whatsapp: "5581991795866",
  instagram: "paraleloagencia",
  slogan: "Ao seu lado, na mesma direção.",

  menu: [
    { texto: "Como funciona", link: "#como" },
    { texto: "Trabalhos", link: "#trabalhos" },
    { texto: "Vitrine", link: "#vitrine" },
    { texto: "Planos", link: "#planos" },
    { texto: "Quem somos", link: "#quem-somos" }
  ],
  botaoTopo: { texto: "Falar no WhatsApp", textoCelular: "Planos", mensagem: "Oi! Vi o site da Paralelo e quero conversar sobre o meu negócio." },

  // Cada cena é um vídeo curto em loop. "posicao" ajusta o enquadramento no celular (0% topo, 100% base).
  cenas: {
    abraco: { video: "cena/abraco.mp4", imagem: "cena/abraco.webp", descricao: "Alex e Samanta em massinha, abraçados, acenando e chamando quem chega" },
    analise: { video: "cena/analise.mp4", imagem: "cena/analise.webp", descricao: "Samanta, sentada, edita um vídeo no computador e explica para o Alex, que acompanha em pé", posicao: "50%", formato: "3/2" },
    foto: { video: "cena/foto.mp4", imagem: "cena/foto.webp", descricao: "Samanta grava com o celular enquanto Alex ilumina a cena com um bastão de luz", posicao: "100%" },
    pagina: { video: "cena/pagina.mp4", imagem: "cena/pagina.webp", descricao: "Os dois conversam diante de um monitor com uma página no ar", posicao: "100%" },
    venda: { video: "cena/venda.mp4", imagem: "cena/venda.webp", descricao: "Alex mostra o celular, Samanta comemora e balões de mensagem aparecem", posicao: "50%", formato: "3/4" },
    cafe: { video: "cena/cafe.mp4", imagem: "cena/cafe.webp", descricao: "Alex e Samanta numa mesinha de café, oferecendo uma xícara e apontando a banqueta vazia", posicao: "100%" },
    palco: { video: "cena/palco.mp4", imagem: "cena/palco.webp", descricao: "Alex e Samanta no palco, cada um com o seu microfone, dividindo a fala", posicao: "100%" }
  },


  abertura: {
    rotulo: "Agência de marketing e vendas em Recife",
    titulo: "Antes de falar da sua marca, a gente",
    destaque: "escuta você.",
    texto: "A Paralelo cria o seu conteúdo, a sua página e o caminho até a venda. E acompanha tudo do seu lado, não de longe.",
    botoes: [
      { texto: "Ver planos", link: "#planos" },
      { texto: "Falar no WhatsApp", mensagem: "Oi! Vi o site da Paralelo e quero conversar sobre o meu negócio." }
    ]
  },

  como: {
    capitulo: "Como funciona",
    titulo: "Do seu perfil até a venda",
    texto: "Post bonito sem estratégia não enche agenda. Por isso a gente cuida das três partes, junto com você.",
    passos: [
      { titulo: "A gente olha o seu negócio.", texto: "Antes de criar qualquer coisa, entende o que você vende, para quem e o que já está funcionando." },
      { titulo: "Grava e cria com você.", texto: "Vai até o seu negócio, grava e transforma isso em Reels, carrosséis e na sua página." },
      { titulo: "Acompanha o que vira venda.", texto: "Olha as conversas e os números junto com você e ajusta o caminho todo mês." }
    ]
  },

  trabalhos: {
    capitulo: "Trabalhos",
    titulo: "Feito pela Paralelo",
    texto: "Alguns projetos recentes, de negócios daqui. Toque para assistir com som.",
    itens: [
      { cliente: "Principia", segmento: "Cosméticos", feito: "Cobertura de evento de lançamento", video: "video/principia.mp4", capa: "img/capa-principia.jpg" },
      { cliente: "Moriá", segmento: "Escola de beleza", feito: "Vídeo de apresentação da escola com a Ana Célia", video: "video/moria.mp4", capa: "img/capa-moria.jpg" },
      { cliente: "Bendita Casa", segmento: "Confeitaria", feito: "Campanha de Dia dos Pais", video: "video/bendita.mp4", capa: "img/capa-bendita.jpg" },
      { cliente: "Juliana Macedo", segmento: "Psicóloga", feito: "Reels de posicionamento", video: "video/juliana.mp4", capa: "img/capa-juliana.jpg" }
    ],
    botao: "Quero um trabalho assim",
    mensagem: "Oi! Vi os trabalhos no site da Paralelo e quero algo assim para o meu negócio."
  },

  vitrine: {
    capitulo: "Vitrine",
    rotulo: "Sua página no ar",
    titulo: "Quem te procura no Google encontra o quê?",
    texto: "Muita gente conhece seu negócio pelo Instagram e vai embora antes de chamar. A Vitrine é uma página só sua, com o que a pessoa precisa para decidir: o que você faz, seus trabalhos, onde te encontrar e um botão que leva direto para o seu WhatsApp.",
    inclui: [
      "Uma página com a cara da sua marca, com animação quando combinar com o seu negócio",
      "Seu perfil no Google criado ou arrumado, para você aparecer nas buscas da sua região",
      "Botões de WhatsApp com mensagem pronta, para a pessoa chamar sem pensar duas vezes",
      "A campanha do mês atualizada na página, todo mês"
    ],
    prova: "Você está dentro de uma Vitrine agora.",
    provaTexto: "Esta página foi feita pela Paralelo, do desenho à animação. A do seu negócio é criada sob medida, com a sua cara.",
    botao: "Quero uma Vitrine",
    mensagem: "Oi! Vi o site da Paralelo e quero uma Vitrine para o meu negócio.",
    presente: "No plano Ponto de Partida, a Vitrine vem de presente."
  },

  planos: {
    capitulo: "Planos",
    titulo: "Planos de marketing",
    aPartir: "a partir de",
    preco: "R$ 499,90",
    periodo: "por mês",
    texto: "Três jeitos de ter a Paralelo do seu lado. O valor de cada plano depende do que o seu negócio precisa, e a gente te apresenta tudo numa conversa, sem compromisso.",
    itens: [
      {
        nome: "Ponto de Partida",
        selo: "Vitrine de presente",
        frase: "Para começar a postar com estratégia.",
        inclui: ["Análise do seu perfil", "1 dia de gravação por mês", "4 Reels e 4 carrosséis", "Vitrine de presente"],
        botao: "Quero saber mais",
        mensagem: "Oi! Vi o plano Ponto de Partida no site da Paralelo e quero saber o valor e como funciona."
      },
      {
        nome: "Lado a Lado",
        selo: "",
        frase: "Conteúdo e venda andando juntos.",
        inclui: ["1 dia de gravação por mês", "8 Reels e 8 carrosséis", "Roteiro de stories toda semana", "Consultoria mensal e revisão das suas conversas", "Vitrine incluída"],
        botao: "Quero saber mais",
        mensagem: "Oi! Vi o plano Lado a Lado no site da Paralelo e quero saber o valor e como funciona."
      },
      {
        nome: "Na Mesma Direção",
        selo: "Poucas vagas",
        frase: "A gente assume suas redes e acompanha sua venda toda semana.",
        inclui: ["Suas redes completas: posts, stories, comentários e direct", "2 dias de gravação por mês", "12 Reels e 12 carrosséis", "Mentoria de vendas toda semana", "Vitrine incluída"],
        botao: "Quero saber se tem vaga",
        mensagem: "Oi! Vi o plano Na Mesma Direção no site da Paralelo e quero saber se ainda tem vaga para o meu negócio."
      }
    ],
    extras: [
      { titulo: "Anúncios", texto: "Instagram e Facebook, em qualquer plano. A verba dos anúncios você paga direto para a Meta, na sua conta.", botao: "Quero anunciar", mensagem: "Oi! Vi no site da Paralelo o serviço de anúncios e quero entender como funciona para o meu negócio." }
    ]
  },

  // Teste rápido: cada resposta soma pontos (0, 1 ou 2). A última pergunta vale em dobro.
  teste: {
    titulo: "Não sabe qual escolher?",
    texto: "Responda 3 perguntas e veja o plano que combina com o seu momento.",
    perguntas: [
      { p: "Como estão suas redes hoje?", r: ["Paradas ou quase paradas", "Posto, mas não vejo retorno", "Posto bem, mas não tenho tempo"] },
      { p: "Onde está o maior problema?", r: ["Ninguém me encontra", "As pessoas chamam, mas não compram", "Falta tempo para cuidar de tudo"] },
      { p: "Quanto você quer passar para a gente?", r: ["Só o conteúdo", "O conteúdo e ajuda na venda", "Tudo, quero focar no meu negócio"] }
    ],
    resultado: "O plano que combina com você é",
    extraVitrine: "E a Vitrine vai ajudar o seu negócio a ser encontrado.",
    botao: "Falar sobre esse plano",
    refazer: "Refazer o teste"
  },

  quemSomos: {
    capitulo: "Quem somos",
    titulo: "Somos Alex e Samanta.",
    imagem: "img/quem-somos.jpg",
    textos: [
      "A Samanta é publicitária há mais de 10 anos e cuida do marketing: posicionamento, criação e o jeito de contar a sua história. O Alex é estrategista comercial e cuida da venda: oferta, atendimento e o que acontece depois que o cliente chama.",
      "Sócios na Paralelo e casados fora dela. Por isso, aqui, trabalhar lado a lado não é força de expressão. A gente atende poucos negócios de cada vez, em Recife e região metropolitana, porque crescer exige mais do que postar: exige estratégia, constância e decisão."
    ]
  },

  perguntas: [
    { p: "Quanto custa?", r: "Os planos de marketing começam em R$ 499,90 por mês. O valor de cada um depende do que o seu negócio precisa, e a gente te apresenta tudo num café ou no WhatsApp, sem compromisso." },
    { p: "Por que a permanência mínima é de 3 meses?", r: "Porque conteúdo e venda precisam de tempo. No primeiro mês a gente conhece o seu negócio e testa. No segundo e no terceiro, ajusta pelo que funcionou." },
    { p: "Vocês atendem onde?", r: "Recife e região metropolitana, com gravação no seu negócio. A estratégia e o acompanhamento também acontecem online." },
    { p: "Quem paga os anúncios?", r: "Você, direto para a Meta, no seu cartão e na sua conta. A gente cuida da gestão. Quanto investir é decisão sua." },
    { p: "E se eu cancelar a Vitrine?", r: "A página sai do ar depois de um aviso. Seu domínio e seu perfil no Google continuam seus." },
    { p: "Preciso aparecer nos vídeos?", r: "Não é obrigatório. A gente grava o seu trabalho, o seu espaço e a sua equipe. Se você quiser aparecer, a gente te ajuda a ficar à vontade na frente da câmera." }
  ],

  contato: {
    capitulo: "Contato",
    titulo: "Vamos tomar um cafezinho?",
    texto: "Sem pressão e sem compromisso. Você fala do seu negócio, a gente te diz com sinceridade qual plano faz sentido e qual é a condição deste mês.",
    botao: "Marcar um café",
    mensagem: "Oi! Vi o site da Paralelo e quero marcar um café para conversar sobre os planos para o meu negócio.",
    area: "Atendemos Recife e região metropolitana."
  },

  rodape: { assinatura: "Esta página foi criada pela Paralelo.", link: "Quero uma assim", mensagem: "Oi! Vi o site da Paralelo e quero uma página assim para o meu negócio." },

  botaoFlutuante: { texto: "WhatsApp", mensagem: "Oi! Estou no site da Paralelo e queria tirar uma dúvida." }
};
