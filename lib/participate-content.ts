import { participateContentSchema } from "@/lib/content-schemas";

// Textos de /participe. Formato em lib/content-schemas.ts; o parse quebra o build se algo
// estiver fora do formato.
//
// Regra do FAQ: só entra pergunta com resposta afirmada no CLAUDE.md (ou em fonte oficial
// citada). Pergunta sem resposta fica aqui, em comentário, e não aparece na tela. Para essas
// dúvidas, a página oferece o botão de WhatsApp.
//
// [A CONFIRMAR] Quanto custa? (inscrição, mensalidade, acampamentos)
// [A CONFIRMAR] Precisa de uniforme? Quanto custa e quando é usado?
// [A CONFIRMAR] Quem acompanha os desbravadores nas reuniões e nas saídas? Precisa de
//   autorização dos pais para acampamentos?
// [A CONFIRMAR] O site publica foto do meu filho? O site já tem fotos de grupo, mas a
//   autorização de imagem para o site ainda depende da diretoria. Por enquanto o tema fica
//   só em /privacidade (só fotos de grupo, nenhum nome, pedido de remoção pelo WhatsApp).
// [A CONFIRMAR] Precisa ser adventista para participar?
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
        // Religião: fundação na IASD e AML (CLAUDE.md) + a frente espiritual do tripé (Home).
        question: "O clube é ligado a alguma igreja?",
        answer: [
          "Sim. O clube foi fundado na Igreja Adventista do Sétimo Dia de Machado Mineiro e faz parte da Associação Mineira Leste.",
          "A fé é uma das três frentes do desbravador, ao lado do corpo e da mente, com Bíblia, oração e louvor.",
        ],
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
