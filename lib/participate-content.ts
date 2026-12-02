import { clubFees, meetingSchedule } from "@/lib/club-facts";
import { participateContentSchema } from "@/lib/content-schemas";
import { southAmericanDivision } from "@/lib/movement-facts";

// Textos de /participe. Formato em lib/content-schemas.ts; o parse quebra o build se algo
// estiver fora do formato.
//
// Regra do FAQ: só entra pergunta com resposta afirmada no CLAUDE.md (ou em fonte oficial
// citada). Pergunta sem resposta fica aqui, em comentário, e não aparece na tela. Para essas
// dúvidas, a página oferece o botão de WhatsApp.
//
// Custo, uniforme e segurança entraram na etapa 9, com os dados verificados em 01/12/2026
// (design-ref/revisao-conteudo.md), e foram revistos na etapa 13. O que ainda falta fica
// marcado em cada resposta.
//
// [A CONFIRMAR] O site publica foto do meu filho? O site já tem fotos de grupo, mas a
//   autorização de imagem para o site ainda depende da diretoria. Por enquanto o tema fica
//   só em /privacidade (só fotos de grupo, nenhum nome, pedido de remoção pelo WhatsApp).
// [A CONFIRMAR] Como é a inscrição? (ficha, documentos, autorização dos responsáveis)
// [A CONFIRMAR] Endereço do ponto de encontro. Por isso o link do mapa aponta para a
//   localidade (Machado Mineiro), não para um endereço.
// [A CONFIRMAR] As reuniões param em férias e feriados?
export const participateContent = participateContentSchema.parse({
  intro: {
    label: "Participe",
    title: "Como participar",
    // Não promete "onde são as reuniões": o endereço é [A CONFIRMAR]; a página só tem a localidade.
    lead: "O clube é para quem tem de 10 a 15 anos. Veja o dia, o horário e a localidade do clube, e as respostas para algumas dúvidas de pais e responsáveis.",
  },
  basics: {
    label: "O básico",
    title: "Idade, horário e localidade",
    age: {
      term: "Idade",
      text: "De 10 a 15 anos",
    },
    // Dia e horário: lib/club-facts.ts.
    meetings: {
      term: "Reuniões",
    },
    locality: {
      term: "Localidade",
      text: "Machado Mineiro, Águas Vermelhas (MG)",
      mapLinkText: "Ver Machado Mineiro no mapa",
      // Busca da localidade no Google Maps (formato "Maps URLs", com api=1). É só um link:
      // nada de iframe nem script de terceiros na página.
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=Machado%20Mineiro%2C%20%C3%81guas%20Vermelhas%20-%20MG",
    },
    otherCityQuestion: "Mora em outra cidade?",
    findAClubLinkText: "Encontre um clube perto de você",
  },
  faq: {
    label: "Pais e responsáveis",
    title: "Perguntas e respostas",
    items: [
      {
        // Idade: CLAUDE.md (10 a 15 anos) + fonte oficial das classes (ver lib/home-content.ts).
        // "Para quem tem", e não "adolescentes": aos 10 e 11 anos a pessoa ainda é criança (ECA).
        question: "Com que idade dá para entrar no clube?",
        answer: [
          "O clube é para quem tem de 10 a 15 anos.",
          "Cada idade tem a sua classe, de Amigo, aos 10 anos, a Guia, aos 15.",
        ],
      },
      {
        // Religião: fundação na IASD e AML (CLAUDE.md) + a frente espiritual do tripé (Home)
        // + a fonte oficial, citada ao pé da letra (página "Quem somos" dos Desbravadores,
        // link abaixo, conferida em 02/12/2026).
        question: "O clube é de alguma igreja? Precisa ser adventista?",
        answer: [
          "O clube foi fundado na Igreja Adventista do Sétimo Dia de Machado Mineiro e faz parte da Associação Mineira Leste.",
          "Não precisa ser adventista. A página oficial dos Desbravadores diz: “Meninos e meninas de qualquer fé religiosa podem participar”.",
          "A fé é uma das três frentes do desbravador, ao lado do corpo e da mente, com Bíblia, oração e louvor.",
        ],
        link: {
          text: "Quem somos, no portal oficial dos Desbravadores",
          url: "https://www.adventistas.org/pt/desbravadores/quem-somos/",
        },
      },
      {
        // Não existe taxa nacional: cada clube define a sua. Acampamentos e camporis à parte.
        // [A CONFIRMAR] valor da mensalidade: preencher clubFees, em lib/club-facts.ts. A
        //   segunda frase muda sozinha.
        question: "Quanto custa?",
        answer: [
          "Não existe uma taxa nacional: cada clube define a sua.",
          clubFees.monthlyLabel === null
            ? "O valor no Guerreiros do Monte é informado pela diretoria."
            : `No Guerreiros do Monte: ${clubFees.monthlyLabel}.`,
          "Acampamentos e camporis são cobrados à parte.",
        ],
      },
      {
        // Faixa de preço de mercado: R$ 300 a R$ 400, consulta de 01/12/2026 (número de fonte
        // externa: sempre com a data).
        // Peças do uniforme de gala: a lista vem de lojas e de material de clube, NÃO do
        // Regulamento de Uniformes (RUD), que estava fora do ar em 01/12/2026. Por isso a
        // resposta diz de onde ela vem e qual é a referência oficial (revisão de conteúdo).
        question: "Precisa de uniforme?",
        answer: [
          "Para visitar, não precisa.",
          // "Uniforme oficial, ou uniforme de gala": página oficial de Símbolos.
          "O uniforme oficial dos Desbravadores é o de gala: camisa cáqui, calça ou saia verde, cinto com fivela, lenço com prendedor, tiras com o nome e o nome do clube, faixa de especialidades e boné opcional.",
          "Essa lista vem de lojas e de material de clube. A referência oficial é o Regulamento de Uniformes da Divisão Sul-Americana, " +
            `${southAmericanDivision.explanation}.`,
          "Em consulta de 1º de dezembro de 2026, o uniforme de gala custava entre R$ 300 e R$ 400 no mercado.",
        ],
        link: {
          text: "Fornecedores oficiais de uniforme, no portal dos clubes",
          url: "https://clubes.adventistas.org/br/suppliers/",
        },
      },
      {
        // Tudo previsto no Manual Administrativo de Desbravadores. O PDF do manual só abre em
        // http (http://deptos.adventistas.org.s3.us-east-1.amazonaws.com/desbravadores/
        // ManualAdministrativoDesbravadores.pdf); o link abaixo é a página oficial do manual,
        // em https, como o schema exige.
        question: "E a segurança nas saídas e nos acampamentos?",
        answer: [
          "O Manual Administrativo dos Desbravadores prevê ficha de saúde, autorização de saída assinada pelos responsáveis, seguro anual e normas para caminhadas e acampamentos.",
          // Dia e horário: lib/club-facts.ts.
          `Pais e responsáveis: venham conhecer a diretoria numa reunião. Elas são ${meetingSchedule.dayInSentence}, das ${meetingSchedule.start.label} às ${meetingSchedule.end.label}.`,
        ],
        link: {
          text: "Manual Administrativo dos Desbravadores",
          url: "https://www.adventistas.org/pt/desbravadores/manual-administrativo-de-desbravadores/",
        },
      },
    ],
    // Portal de bambu num Campori, sem pessoas (fora da /galeria: pageOnly no manifest).
    // Recorte 4:3 perto do topo (mostra de 7% a 63% da altura): a bandeira e o portal ficam,
    // o gramado de baixo sai.
    // [A CONFIRMAR] o portal mostra o emblema oficial dos Desbravadores; o CLAUDE.md
    //   condiciona o uso do emblema à autorização da AML.
    photo: { slug: "portal-governadorvaldares1-2024", framing: "4:3", focus: "50% 15%" },
  },
  // Só aparece quando há número de WhatsApp válido (ver app/participe/page.tsx).
  // Texto neutro: no modo demonstração o número é o do Vitor, não o do clube.
  contact: {
    title: "Quer participar ou ficou com alguma dúvida?",
    text: "Mande a sua dúvida pelo WhatsApp.",
  },
});
