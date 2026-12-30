import type { LessonV2 } from '../../types';

// Duo Learn v2.0 — trilha Adolescentes, nível A1, 20 lições (5 etapas × 4).
// Micro-história por lição, 3 chunks novos com reaparição programada,
// produção guiada avaliada no aparelho por checklist (sem IA).
export const lessons: LessonV2[] = [
  {
    id: "teens-01",
    title: "A música nova",
    track: "teens",
    level: "A1",
    stage: 1,
    order: 1,
    theme: "Música e amigos",
    chunks: [
      {
        id: "t01-a",
        text: "Have you heard...?",
        pt: "Você já ouviu...?",
        reappearsIn: [
          "teens-03",
          "teens-06"
        ]
      },
      {
        id: "t01-b",
        text: "It's so good!",
        pt: "É muito boa!",
        reappearsIn: [
          "teens-03",
          "teens-09"
        ]
      },
      {
        id: "t01-c",
        text: "Send me the link",
        pt: "Me manda o link",
        reappearsIn: [
          "teens-03",
          "teens-09"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Have you heard the new song?",
        pt: "Você já ouviu a música nova?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Not yet. Is it good?",
        pt: "Ainda não. É boa?"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "It's so good!",
        pt: "É muito boa!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Send me the link, please.",
        pt: "Me manda o link, por favor."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Sure! Check your phone.",
        pt: "Claro! Olha seu celular."
      }
    ],
    tip: {
      title: "Sem “for” aqui",
      body: "É “send me the link”, nunca “send for me”. O “me” já diz pra quem é — não precisa do “for”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que o Leo pede pra Mia?",
        options: [
          "O celular dela",
          "Um ingresso pro show",
          "O fone dela",
          "O link da música"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "Have you ___ the new song?",
        options: [
          "hearing",
          "listen",
          "heard",
          "hear"
        ],
        answerIndex: 2,
        pt: "Você já ouviu a música nova?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Me manda o link.",
        words: [
          "link",
          "Send",
          "the",
          "me",
          "song"
        ],
        answerEn: "Send me the link.",
        alternatives: [
          "send me the link",
          "send me the link please"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "It's so good!",
        alternatives: [
          "its so good",
          "it is so good"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Have you heard the new song?",
        pt: "Você já ouviu a música nova?",
        alternatives: [
          "have you heard the new song",
          "have you heard it"
        ]
      }
    ],
    production: {
      promptPt: "Conte pra um amigo sobre uma música e peça o link dela.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou com “Have you heard...?”",
          anyOf: [
            "have you heard"
          ]
        },
        {
          id: "c2",
          labelPt: "Falou da música",
          anyOf: [
            "song",
            "music",
            "album",
            "band"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu com “Send me the link”",
          anyOf: [
            "send me the link",
            "send me it",
            "send the link"
          ]
        }
      ],
      exampleEn: "Have you heard the new song? It's so good! Send me the link!"
    }
  },
  {
    id: "teens-02",
    title: "Novo na escola",
    track: "teens",
    level: "A1",
    stage: 1,
    order: 2,
    theme: "Apresentação na escola",
    chunks: [
      {
        id: "t02-a",
        text: "I'm new here",
        pt: "Sou novo(a) aqui",
        reappearsIn: [
          "teens-04",
          "teens-07"
        ]
      },
      {
        id: "t02-b",
        text: "What class are you in?",
        pt: "Em que turma você está?",
        reappearsIn: [
          "teens-04",
          "teens-07"
        ]
      },
      {
        id: "t02-c",
        text: "Nice to meet you",
        pt: "Prazer em te conhecer",
        reappearsIn: [
          "teens-04",
          "teens-07"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Hi, I'm new here.",
        pt: "Oi, sou novo aqui."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Welcome! I'm Mia.",
        pt: "Bem-vindo! Eu sou a Mia."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "What class are you in?",
        pt: "Em que turma você está?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Class B. And you?",
        pt: "Turma B. E você?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Me too. Nice to meet you.",
        pt: "Eu também. Prazer em te conhecer."
      }
    ],
    tip: {
      title: "Turma é “in”",
      body: "“Estou na turma B” é “I'm in class B” — com “in”, não “on” nem “at”. Guarda o bloco inteiro."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Em que turma a Mia está?",
        options: [
          "Turma C",
          "Ela não estuda lá",
          "Turma B",
          "Turma A"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "What class are you ___?",
        options: [
          "of",
          "in",
          "on",
          "at"
        ],
        answerIndex: 1,
        pt: "Em que turma você está?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Sou novo aqui.",
        words: [
          "here",
          "new",
          "I'm",
          "class",
          "meet"
        ],
        answerEn: "I'm new here.",
        alternatives: [
          "im new here",
          "i am new here"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Nice to meet you.",
        alternatives: [
          "nice to meet you"
        ]
      },
      {
        type: "speaking",
        phraseEn: "What class are you in?",
        pt: "Em que turma você está?",
        alternatives: [
          "what class are you in"
        ]
      }
    ],
    production: {
      promptPt: "Você chegou numa escola nova. Se apresente e pergunte a turma da pessoa.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I'm new here”",
          anyOf: [
            "im new here",
            "i am new here"
          ]
        },
        {
          id: "c2",
          labelPt: "Perguntou a turma com “What class... in?”",
          anyOf: [
            "what class are you in"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse “Nice to meet you”",
          anyOf: [
            "nice to meet you"
          ]
        }
      ],
      exampleEn: "Hi, I'm new here. What class are you in? Nice to meet you."
    }
  },
  {
    id: "teens-03",
    title: "Depois da aula",
    track: "teens",
    level: "A1",
    stage: 1,
    order: 3,
    theme: "Planos com amigos",
    chunks: [
      {
        id: "t03-a",
        text: "Want to hang out?",
        pt: "Quer sair / ficar junto?",
        reappearsIn: [
          "teens-05",
          "teens-08"
        ]
      },
      {
        id: "t03-b",
        text: "After school",
        pt: "Depois da aula",
        reappearsIn: [
          "teens-05",
          "teens-06"
        ]
      },
      {
        id: "t03-c",
        text: "Sounds good",
        pt: "Parece bom / combinado",
        reappearsIn: [
          "teens-06",
          "teens-07"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Want to hang out after school?",
        pt: "Quer sair depois da aula?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Sounds good! Where?",
        pt: "Combinado! Onde?"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "At my house. New song!",
        pt: "Na minha casa. Música nova!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Send me the link first.",
        pt: "Me manda o link primeiro."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Okay, see you after school.",
        pt: "Tá, te vejo depois da aula."
      }
    ],
    tip: {
      title: "“Hang out” é o rolê",
      body: "“Hang out” é sair/ficar junto sem plano fixo. “Want to hang out?” é o convite mais comum entre amigos."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Onde eles vão se encontrar?",
        options: [
          "Na casa do Leo",
          "Na casa da Mia",
          "Na escola",
          "No shopping"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "Want to hang ___ after school?",
        options: [
          "out",
          "on",
          "up school",
          "off"
        ],
        answerIndex: 0,
        pt: "Quer sair depois da aula?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Parece bom!",
        words: [
          "good",
          "Sounds",
          "school",
          "after"
        ],
        answerEn: "Sounds good!",
        alternatives: [
          "sounds good"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "After school.",
        alternatives: [
          "after school"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Want to hang out after school?",
        pt: "Quer sair depois da aula?",
        alternatives: [
          "want to hang out after school",
          "do you want to hang out after school",
          "wanna hang out after school"
        ]
      }
    ],
    production: {
      promptPt: "Convide um amigo pra sair depois da aula e feche o plano.",
      checklist: [
        {
          id: "c1",
          labelPt: "Convidou com “Want to hang out?”",
          anyOf: [
            "want to hang out",
            "wanna hang out"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “after school”",
          anyOf: [
            "after school"
          ]
        },
        {
          id: "c3",
          labelPt: "Fechou com “Sounds good” ou lugar",
          anyOf: [
            "sounds good",
            "at my house",
            "see you"
          ]
        }
      ],
      exampleEn: "Want to hang out after school? At my house. Sounds good!"
    }
  },
  {
    id: "teens-04",
    title: "Meu celular morreu",
    track: "teens",
    level: "A1",
    stage: 1,
    order: 4,
    theme: "Celular e tecnologia",
    chunks: [
      {
        id: "t04-a",
        text: "My phone is dead",
        pt: "Meu celular morreu (sem bateria)",
        reappearsIn: [
          "teens-08",
          "teens-17"
        ]
      },
      {
        id: "t04-b",
        text: "Can I use your charger?",
        pt: "Posso usar seu carregador?",
        reappearsIn: [
          "teens-06",
          "teens-09"
        ]
      },
      {
        id: "t04-c",
        text: "I need to text my mom",
        pt: "Preciso mandar mensagem pra minha mãe",
        reappearsIn: [
          "teens-06",
          "teens-09"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "My phone is dead.",
        pt: "Meu celular morreu."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Again? Use my charger.",
        pt: "De novo? Usa meu carregador."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Can I use your charger?",
        pt: "Posso usar seu carregador?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Sure. Here you go.",
        pt: "Claro. Aqui está."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I need to text my mom.",
        pt: "Preciso mandar mensagem pra minha mãe."
      }
    ],
    tip: {
      title: "Celular “morre” igual",
      body: "“My phone is dead” é bateria zerada, igualzinho ao português. E “text” vira verbo: mandar mensagem."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que o Leo precisa do carregador?",
        options: [
          "O celular dele ficou sem bateria",
          "Ele perdeu o celular",
          "O celular quebrou a tela",
          "Ele quer um celular novo"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "My phone is ___.",
        options: [
          "died",
          "death",
          "dying",
          "dead"
        ],
        answerIndex: 3,
        pt: "Meu celular morreu."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Posso usar seu carregador?",
        words: [
          "charger",
          "your",
          "use",
          "Can",
          "I",
          "phone"
        ],
        answerEn: "Can I use your charger?",
        alternatives: [
          "can i use your charger"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I need to text my mom.",
        alternatives: [
          "i need to text my mom",
          "i need to text my mum"
        ]
      },
      {
        type: "speaking",
        phraseEn: "My phone is dead.",
        pt: "Meu celular morreu.",
        alternatives: [
          "my phone is dead"
        ]
      }
    ],
    production: {
      promptPt: "Seu celular morreu. Peça o carregador e explique o motivo.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “My phone is dead”",
          anyOf: [
            "my phone is dead"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu com “Can I use your charger?”",
          anyOf: [
            "can i use your charger"
          ]
        },
        {
          id: "c3",
          labelPt: "Explicou com “I need to text...”",
          anyOf: [
            "i need to text"
          ]
        }
      ],
      exampleEn: "My phone is dead. Can I use your charger? I need to text my mom."
    }
  },
  {
    id: "teens-05",
    title: "Prova amanhã",
    track: "teens",
    level: "A1",
    stage: 2,
    order: 5,
    theme: "Estudos e prova",
    chunks: [
      {
        id: "t05-a",
        text: "We have a test tomorrow",
        pt: "Temos prova amanhã",
        reappearsIn: [
          "teens-07",
          "teens-10"
        ]
      },
      {
        id: "t05-b",
        text: "I didn't study",
        pt: "Eu não estudei",
        reappearsIn: [
          "teens-07",
          "teens-10"
        ]
      },
      {
        id: "t05-c",
        text: "Can you help me study?",
        pt: "Você pode me ajudar a estudar?",
        reappearsIn: [
          "teens-07",
          "teens-10"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "We have a test tomorrow.",
        pt: "Temos prova amanhã."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Oh no. I didn't study.",
        pt: "Ah, não. Eu não estudei."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Can you help me study?",
        pt: "Você pode me ajudar a estudar?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Me? I need help too!",
        pt: "Eu? Eu também preciso de ajuda!"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Let's study after school.",
        pt: "Vamos estudar depois da aula."
      }
    ],
    tip: {
      title: "“Didn't” carrega o “não”",
      body: "“I didn't study” é “eu não estudei”. Sem o “n't”, vira “eu estudei” — bem na véspera da prova!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Qual é o problema do Leo?",
        options: [
          "Ele perdeu a prova",
          "Ele não tem o livro",
          "Ele faltou à aula",
          "Ele não estudou pra prova"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "I ___ study.",
        options: [
          "am not",
          "not",
          "didn't",
          "don't did"
        ],
        answerIndex: 2,
        pt: "Eu não estudei."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Temos prova amanhã.",
        words: [
          "tomorrow",
          "test",
          "a",
          "have",
          "We",
          "study"
        ],
        answerEn: "We have a test tomorrow.",
        alternatives: [
          "we have a test tomorrow",
          "weve got a test tomorrow"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I didn't study.",
        alternatives: [
          "i didnt study",
          "i did not study"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Can you help me study?",
        pt: "Você pode me ajudar a estudar?",
        alternatives: [
          "can you help me study"
        ]
      }
    ],
    production: {
      promptPt: "Amanhã tem prova e você não estudou. Conte e peça ajuda.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse da prova amanhã",
          anyOf: [
            "we have a test tomorrow",
            "test tomorrow"
          ]
        },
        {
          id: "c2",
          labelPt: "Confessou com “I didn't study”",
          anyOf: [
            "i didnt study",
            "i did not study"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu ajuda pra estudar",
          anyOf: [
            "can you help me study",
            "help me study"
          ]
        }
      ],
      exampleEn: "We have a test tomorrow. I didn't study. Can you help me study?"
    }
  },
  {
    id: "teens-06",
    title: "Não sou muito bom nisso",
    track: "teens",
    level: "A1",
    stage: 2,
    order: 6,
    theme: "Esporte com amigos",
    chunks: [
      {
        id: "t06-a",
        text: "Do you play soccer?",
        pt: "Você joga futebol?",
        reappearsIn: [
          "teens-08",
          "teens-11"
        ]
      },
      {
        id: "t06-b",
        text: "I'm not very good",
        pt: "Não sou muito bom/boa",
        reappearsIn: [
          "teens-08",
          "teens-11"
        ]
      },
      {
        id: "t06-c",
        text: "Let's practice together",
        pt: "Vamos treinar juntos",
        reappearsIn: [
          "teens-08",
          "teens-11"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Do you play soccer?",
        pt: "Você joga futebol?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Yes, but I'm not very good.",
        pt: "Sim, mas não sou muito boa."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Me neither. Let's practice together.",
        pt: "Nem eu. Vamos treinar juntos."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Sounds good. After school?",
        pt: "Combinado. Depois da aula?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "After school. Don't be late!",
        pt: "Depois da aula. Não se atrase!"
      }
    ],
    tip: {
      title: "Esporte é “play”",
      body: "Jogar futebol é “play soccer” — sem “the”, sem “a”. E o “não sou” é “I'm not”, com o “not” depois do “'m”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Como a Mia joga futebol?",
        options: [
          "Ela nunca jogou",
          "Ela só assiste",
          "Ela joga, mas não muito bem",
          "Ela é a melhor do time"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "I'm ___ very good.",
        options: [
          "not am",
          "not",
          "no",
          "don't"
        ],
        answerIndex: 1,
        pt: "Não sou muito boa."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Vamos treinar juntos.",
        words: [
          "together",
          "practice",
          "Let's",
          "soccer",
          "good"
        ],
        answerEn: "Let's practice together.",
        alternatives: [
          "lets practice together",
          "let us practice together"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Do you play soccer?",
        alternatives: [
          "do you play soccer"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I'm not very good.",
        pt: "Não sou muito bom/boa.",
        alternatives: [
          "im not very good",
          "i am not very good"
        ]
      }
    ],
    production: {
      promptPt: "Um amigo te chama pra jogar. Diga que não é muito bom e proponha treinar.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou ou falou de jogar",
          anyOf: [
            "do you play soccer",
            "play soccer",
            "play"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “I'm not very good”, com o “not”",
          anyOf: [
            "im not very good",
            "i am not very good"
          ]
        },
        {
          id: "c3",
          labelPt: "Propôs treinar juntos",
          anyOf: [
            "lets practice together",
            "let us practice together",
            "practice together"
          ]
        }
      ],
      exampleEn: "Do you play soccer? I'm not very good. Let's practice together."
    }
  },
  {
    id: "teens-07",
    title: "Filme no sábado",
    track: "teens",
    level: "A1",
    stage: 2,
    order: 7,
    theme: "Cinema e gostos",
    chunks: [
      {
        id: "t07-a",
        text: "What movie do you want to watch?",
        pt: "Que filme você quer assistir?",
        reappearsIn: [
          "teens-09",
          "teens-12"
        ]
      },
      {
        id: "t07-b",
        text: "I don't like horror movies",
        pt: "Não gosto de filme de terror",
        reappearsIn: [
          "teens-09",
          "teens-12"
        ]
      },
      {
        id: "t07-c",
        text: "How about Saturday?",
        pt: "Que tal sábado?",
        reappearsIn: [
          "teens-09",
          "teens-12"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "What movie do you want to watch?",
        pt: "Que filme você quer assistir?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Not horror. I don't like horror movies.",
        pt: "Terror não. Não gosto de filme de terror."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "A comedy, then. How about Saturday?",
        pt: "Uma comédia, então. Que tal sábado?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Sounds good. After school?",
        pt: "Combinado. Depois da aula?"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Saturday, Leo. No school!",
        pt: "Sábado, Leo. Sem aula!"
      }
    ],
    tip: {
      title: "Assistir é “watch”",
      body: "Filme a gente “watch”, não “see” nem “look”. E “I don't like” guarda o “não” no “don't”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Que tipo de filme o Leo NÃO quer?",
        options: [
          "Animação",
          "Terror",
          "Comédia",
          "Ação"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "I ___ like horror movies.",
        options: [
          "don't",
          "do",
          "am not",
          "not"
        ],
        answerIndex: 0,
        pt: "Não gosto de filme de terror."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Que tal sábado?",
        words: [
          "Saturday",
          "about",
          "How",
          "movie",
          "watch"
        ],
        answerEn: "How about Saturday?",
        alternatives: [
          "how about saturday"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "What movie do you want to watch?",
        alternatives: [
          "what movie do you want to watch",
          "what movie do you wanna watch"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I don't like horror movies.",
        pt: "Não gosto de filme de terror.",
        alternatives: [
          "i dont like horror movies",
          "i do not like horror movies",
          "i dont like horror",
          "i do not like horror"
        ]
      }
    ],
    production: {
      promptPt: "Combine um filme com um amigo: pergunte o filme e sugira o dia.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou com “What movie... watch?”",
          anyOf: [
            "what movie do you want to watch",
            "what movie"
          ]
        },
        {
          id: "c2",
          labelPt: "Sugeriu com “How about...?”",
          anyOf: [
            "how about saturday",
            "how about friday",
            "how about sunday"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse um gosto, com “don't” se for não gostar",
          anyOf: [
            "i dont like",
            "i do not like",
            "i like comedy",
            "i like action"
          ]
        }
      ],
      exampleEn: "What movie do you want to watch? I don't like horror movies. How about Saturday?"
    }
  },
  {
    id: "teens-08",
    title: "Trabalho em grupo",
    track: "teens",
    level: "A1",
    stage: 2,
    order: 8,
    theme: "Escola e colaboração",
    chunks: [
      {
        id: "t08-a",
        text: "Let's work together",
        pt: "Vamos trabalhar juntos",
        reappearsIn: [
          "teens-10",
          "teens-13"
        ]
      },
      {
        id: "t08-b",
        text: "I'll do the slides",
        pt: "Eu faço os slides",
        reappearsIn: [
          "teens-10",
          "teens-13"
        ]
      },
      {
        id: "t08-c",
        text: "Can you send me your part?",
        pt: "Você pode me mandar sua parte?",
        reappearsIn: [
          "teens-10",
          "teens-13"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Let's work together on this.",
        pt: "Vamos trabalhar juntos nisso."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Okay. I'll do the slides.",
        pt: "Tá. Eu faço os slides."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Can you send me your part?",
        pt: "Você pode me mandar sua parte?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Tonight. My phone is dead now.",
        pt: "Hoje à noite. Meu celular morreu agora."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "No problem. Text me later.",
        pt: "Sem problema. Me manda mensagem depois."
      }
    ],
    tip: {
      title: "“I'll” é “eu vou / eu faço”",
      body: "“I'll do the slides” é você se oferecendo: “deixa que eu faço”. É o jeito natural de dividir tarefa."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quem vai fazer os slides?",
        options: [
          "A Mia",
          "O Leo",
          "A professora",
          "Ninguém ainda"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "___ do the slides.",
        options: [
          "I'm",
          "I is",
          "Me",
          "I'll"
        ],
        answerIndex: 3,
        pt: "Eu faço os slides."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Você pode me mandar sua parte?",
        words: [
          "part",
          "your",
          "me",
          "send",
          "you",
          "Can",
          "slides"
        ],
        answerEn: "Can you send me your part?",
        alternatives: [
          "can you send me your part"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Let's work together.",
        alternatives: [
          "lets work together",
          "let us work together"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I'll do the slides.",
        pt: "Eu faço os slides.",
        alternatives: [
          "ill do the slides",
          "i will do the slides"
        ]
      }
    ],
    production: {
      promptPt: "Divida o trabalho em grupo: proponha trabalhar junto e peça a parte do colega.",
      checklist: [
        {
          id: "c1",
          labelPt: "Propôs com “Let's work together”",
          anyOf: [
            "lets work together",
            "let us work together"
          ]
        },
        {
          id: "c2",
          labelPt: "Assumiu uma parte com “I'll do...”",
          anyOf: [
            "ill do",
            "i will do"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu a parte com “send me your part”",
          anyOf: [
            "send me your part",
            "can you send me"
          ]
        }
      ],
      exampleEn: "Let's work together. I'll do the slides. Can you send me your part?"
    }
  },
  {
    id: "teens-09",
    title: "Playlist nova",
    track: "teens",
    level: "A1",
    stage: 3,
    order: 9,
    theme: "Música e tecnologia",
    chunks: [
      {
        id: "t09-a",
        text: "I made a playlist",
        pt: "Eu fiz uma playlist",
        reappearsIn: [
          "teens-11",
          "teens-14"
        ]
      },
      {
        id: "t09-b",
        text: "Check it out",
        pt: "Dá uma olhada / escuta aí",
        reappearsIn: [
          "teens-11",
          "teens-14"
        ]
      },
      {
        id: "t09-c",
        text: "This song is stuck in my head",
        pt: "Essa música grudou na minha cabeça",
        reappearsIn: [
          "teens-11",
          "teens-14"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "I made a playlist for you.",
        pt: "Eu fiz uma playlist pra você."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Really? Send me the link.",
        pt: "Sério? Me manda o link."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Check it out. Song two!",
        pt: "Escuta aí. A segunda música!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "This song is stuck in my head.",
        pt: "Essa música grudou na minha cabeça."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "It's so good, right?",
        pt: "É muito boa, né?"
      }
    ],
    tip: {
      title: "“Check it out” serve pra tudo",
      body: "“Check it out” é “dá uma olhada/escutada nisso” — música, vídeo, foto. Um bloco só pra muita coisa."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia fez pro Leo?",
        options: [
          "Um vídeo",
          "Um desenho",
          "Um convite",
          "Uma playlist"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "I ___ a playlist.",
        options: [
          "did make to",
          "maked",
          "made",
          "make yesterday"
        ],
        answerIndex: 2,
        pt: "Eu fiz uma playlist."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Dá uma escutada nisso.",
        words: [
          "out",
          "it",
          "Check",
          "playlist",
          "song"
        ],
        answerEn: "Check it out.",
        alternatives: [
          "check it out"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "This song is stuck in my head.",
        alternatives: [
          "this song is stuck in my head"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I made a playlist.",
        pt: "Eu fiz uma playlist.",
        alternatives: [
          "i made a playlist"
        ]
      }
    ],
    production: {
      promptPt: "Mostre sua playlist nova pra um amigo e fale da música que grudou.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I made a playlist”",
          anyOf: [
            "i made a playlist"
          ]
        },
        {
          id: "c2",
          labelPt: "Chamou com “Check it out”",
          anyOf: [
            "check it out"
          ]
        },
        {
          id: "c3",
          labelPt: "Falou da música grudada",
          anyOf: [
            "stuck in my head",
            "send me the link"
          ]
        }
      ],
      exampleEn: "I made a playlist. Check it out! This song is stuck in my head."
    }
  },
  {
    id: "teens-10",
    title: "Jogo hoje à noite?",
    track: "teens",
    level: "A1",
    stage: 3,
    order: 10,
    theme: "Jogos e planos online",
    chunks: [
      {
        id: "t10-a",
        text: "Are you online tonight?",
        pt: "Você vai estar online hoje à noite?",
        reappearsIn: [
          "teens-12",
          "teens-15"
        ]
      },
      {
        id: "t10-b",
        text: "I can't play right now",
        pt: "Não posso jogar agora",
        reappearsIn: [
          "teens-12",
          "teens-15"
        ]
      },
      {
        id: "t10-c",
        text: "Maybe later",
        pt: "Talvez depois",
        reappearsIn: [
          "teens-12",
          "teens-15"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Are you online tonight?",
        pt: "Você vai estar online hoje à noite?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "I can't play right now.",
        pt: "Não posso jogar agora."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Test tomorrow, right?",
        pt: "Prova amanhã, né?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Yes. Maybe later, okay?",
        pt: "Sim. Talvez depois, tá?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Okay. Text me later.",
        pt: "Tá. Me manda mensagem depois."
      }
    ],
    tip: {
      title: "“Right now” é agora mesmo",
      body: "“I can't play right now” é “não posso jogar agora” — e o “can't” é quem carrega o “não posso”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que a Mia não pode jogar agora?",
        options: [
          "Porque vai sair",
          "Porque não gosta do jogo",
          "Porque tem prova amanhã",
          "Porque o celular morreu"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "I ___ play right now.",
        options: [
          "am not",
          "can't",
          "can",
          "don't can"
        ],
        answerIndex: 1,
        pt: "Não posso jogar agora."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Você vai estar online hoje à noite?",
        words: [
          "tonight",
          "online",
          "you",
          "Are",
          "later",
          "play"
        ],
        answerEn: "Are you online tonight?",
        alternatives: [
          "are you online tonight"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Maybe later.",
        alternatives: [
          "maybe later"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I can't play right now.",
        pt: "Não posso jogar agora.",
        alternatives: [
          "i cant play right now",
          "i cannot play right now",
          "i can not play right now"
        ]
      }
    ],
    production: {
      promptPt: "Um amigo te chama pra jogar, mas você não pode agora. Responda e deixe pra depois.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse que não pode, com “can't”",
          anyOf: [
            "i cant play",
            "i cannot play",
            "i can not play"
          ]
        },
        {
          id: "c2",
          labelPt: "Usou “right now” ou “tonight”",
          anyOf: [
            "right now",
            "tonight"
          ]
        },
        {
          id: "c3",
          labelPt: "Deixou pra depois com “Maybe later”",
          anyOf: [
            "maybe later"
          ]
        }
      ],
      exampleEn: "I can't play right now. Maybe later, okay?"
    }
  },
  {
    id: "teens-11",
    title: "A foto ficou boa",
    track: "teens",
    level: "A1",
    stage: 3,
    order: 11,
    theme: "Fotos com amigos",
    chunks: [
      {
        id: "t11-a",
        text: "Can you take a picture?",
        pt: "Você pode tirar uma foto?",
        reappearsIn: [
          "teens-13",
          "teens-16"
        ]
      },
      {
        id: "t11-b",
        text: "My eyes are closed",
        pt: "Meus olhos estão fechados",
        reappearsIn: [
          "teens-13",
          "teens-16"
        ]
      },
      {
        id: "t11-c",
        text: "That's a great photo",
        pt: "Essa foto ficou ótima",
        reappearsIn: [
          "teens-13",
          "teens-16"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Can you take a picture of us?",
        pt: "Você pode tirar uma foto nossa?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Sure. Smile!",
        pt: "Claro. Sorriam!"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Wait, my eyes are closed.",
        pt: "Espera, meus olhos estão fechados."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "One more. That's a great photo!",
        pt: "Mais uma. Essa foto ficou ótima!"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Send me the photo, please.",
        pt: "Me manda a foto, por favor."
      }
    ],
    tip: {
      title: "Foto se “tira” com “take”",
      body: "Tirar foto é “take a picture” — não “make” nem “do”. É bloco pronto: guarda inteiro."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que tiraram outra foto?",
        options: [
          "O celular morreu",
          "Os olhos da Mia estavam fechados",
          "O Leo esqueceu de sorrir",
          "A foto ficou escura"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "Can you ___ a picture?",
        options: [
          "take",
          "make",
          "do",
          "draw photo"
        ],
        answerIndex: 0,
        pt: "Você pode tirar uma foto?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Essa foto ficou ótima.",
        words: [
          "photo",
          "great",
          "a",
          "That's",
          "eyes"
        ],
        answerEn: "That's a great photo.",
        alternatives: [
          "thats a great photo",
          "that is a great photo"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "My eyes are closed.",
        alternatives: [
          "my eyes are closed"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Can you take a picture?",
        pt: "Você pode tirar uma foto?",
        alternatives: [
          "can you take a picture"
        ]
      }
    ],
    production: {
      promptPt: "Peça pra tirarem uma foto sua e elogie o resultado.",
      checklist: [
        {
          id: "c1",
          labelPt: "Pediu com “Can you take a picture?”",
          anyOf: [
            "can you take a picture"
          ]
        },
        {
          id: "c2",
          labelPt: "Elogiou com “great photo”",
          anyOf: [
            "great photo",
            "thats a great photo",
            "that is a great photo"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu a foto ou falou dos olhos",
          anyOf: [
            "send me the photo",
            "my eyes are closed"
          ]
        }
      ],
      exampleEn: "Can you take a picture? That's a great photo! Send me the photo, please."
    }
  },
  {
    id: "teens-12",
    title: "Aprendendo violão",
    track: "teens",
    level: "A1",
    stage: 3,
    order: 12,
    theme: "Música e prática",
    chunks: [
      {
        id: "t12-a",
        text: "I'm learning to play guitar",
        pt: "Estou aprendendo a tocar violão",
        reappearsIn: [
          "teens-14",
          "teens-17"
        ]
      },
      {
        id: "t12-b",
        text: "It's harder than I thought",
        pt: "É mais difícil do que eu pensava",
        reappearsIn: [
          "teens-14",
          "teens-17"
        ]
      },
      {
        id: "t12-c",
        text: "Keep practicing",
        pt: "Continue praticando",
        reappearsIn: [
          "teens-16",
          "teens-19"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "I'm learning to play guitar.",
        pt: "Estou aprendendo a tocar violão."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Actually, that's so cool!",
        pt: "Na verdade, isso é muito legal!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "It's harder than I thought.",
        pt: "É mais difícil do que eu pensava."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Keep practicing. You got this.",
        pt: "Continue praticando. Você consegue."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Thanks. One song at a time.",
        pt: "Valeu. Uma música de cada vez."
      }
    ],
    tip: {
      title: "“Actually” não é “atualmente”",
      body: "“Actually” é “na verdade”. “Atualmente” em inglês é “currently” — falso cognato clássico de brasileiro."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que o Leo está aprendendo?",
        options: [
          "A tocar violão",
          "A cantar",
          "A dançar",
          "A desenhar"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I'm learning to ___ guitar.",
        options: [
          "touch",
          "plays",
          "playing",
          "play"
        ],
        answerIndex: 3,
        pt: "Estou aprendendo a tocar violão."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Continue praticando.",
        words: [
          "practicing",
          "Keep",
          "guitar",
          "harder"
        ],
        answerEn: "Keep practicing.",
        alternatives: [
          "keep practicing"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "It's harder than I thought.",
        alternatives: [
          "its harder than i thought",
          "it is harder than i thought"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I'm learning to play guitar.",
        pt: "Estou aprendendo a tocar violão.",
        alternatives: [
          "im learning to play guitar",
          "i am learning to play guitar"
        ]
      }
    ],
    production: {
      promptPt: "Conte que você está aprendendo algo e que é mais difícil do que pensava.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I'm learning to...”",
          anyOf: [
            "im learning to",
            "i am learning to"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “It's harder than I thought”",
          anyOf: [
            "harder than i thought"
          ]
        },
        {
          id: "c3",
          labelPt: "Citou o instrumento ou a atividade",
          anyOf: [
            "guitar",
            "soccer",
            "english",
            "piano"
          ]
        }
      ],
      exampleEn: "I'm learning to play guitar. It's harder than I thought."
    }
  },
  {
    id: "teens-13",
    title: "Lanche depois da aula",
    track: "teens",
    level: "A1",
    stage: 4,
    order: 13,
    theme: "Comida e preço",
    chunks: [
      {
        id: "t13-a",
        text: "I'm starving",
        pt: "Estou morrendo de fome",
        reappearsIn: [
          "teens-15",
          "teens-18"
        ]
      },
      {
        id: "t13-b",
        text: "I'd like a burger",
        pt: "Eu queria um hambúrguer",
        reappearsIn: [
          "teens-15",
          "teens-18"
        ]
      },
      {
        id: "t13-c",
        text: "How much is it?",
        pt: "Quanto custa?",
        reappearsIn: [
          "teens-15",
          "teens-18"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "I'm starving. Lunch?",
        pt: "Estou morrendo de fome. Almoço?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Yes! I'd like a burger.",
        pt: "Sim! Eu queria um hambúrguer."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Me too. How much is it?",
        pt: "Eu também. Quanto custa?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Eight dollars. Not bad.",
        pt: "Oito dólares. Nada mal."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Sounds good. Let's go.",
        pt: "Combinado. Vamos."
      }
    ],
    tip: {
      title: "“I'd like” é o pedido educado",
      body: "“I'd like a burger” é “eu queria um hambúrguer”. “I want” soa como ordem — no balcão, usa “I'd like”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quanto custa o hambúrguer?",
        options: [
          "Cinco dólares",
          "Dez dólares",
          "Doze dólares",
          "Oito dólares"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "___ like a burger, please.",
        options: [
          "I do",
          "Me",
          "I'd",
          "I am"
        ],
        answerIndex: 2,
        pt: "Eu queria um hambúrguer, por favor."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Estou morrendo de fome.",
        words: [
          "starving",
          "I'm",
          "burger",
          "like"
        ],
        answerEn: "I'm starving.",
        alternatives: [
          "im starving",
          "i am starving"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "How much is it?",
        alternatives: [
          "how much is it"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I'd like a burger, please.",
        pt: "Eu queria um hambúrguer, por favor.",
        alternatives: [
          "id like a burger please",
          "id like a burger",
          "i would like a burger please",
          "i would like a burger"
        ]
      }
    ],
    production: {
      promptPt: "Você está morrendo de fome. Peça um lanche e pergunte o preço.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I'm starving”",
          anyOf: [
            "im starving",
            "i am starving"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu com “I'd like...”",
          anyOf: [
            "id like",
            "i would like"
          ]
        },
        {
          id: "c3",
          labelPt: "Perguntou “How much is it?”",
          anyOf: [
            "how much is it"
          ]
        }
      ],
      exampleEn: "I'm starving. I'd like a burger, please. How much is it?"
    }
  },
  {
    id: "teens-14",
    title: "O ônibus atrasou",
    track: "teens",
    level: "A1",
    stage: 4,
    order: 14,
    theme: "Transporte e atraso",
    chunks: [
      {
        id: "t14-a",
        text: "The bus is late",
        pt: "O ônibus está atrasado",
        reappearsIn: [
          "teens-16",
          "teens-19"
        ]
      },
      {
        id: "t14-b",
        text: "I'm going to be late",
        pt: "Vou me atrasar",
        reappearsIn: [
          "teens-16",
          "teens-19"
        ]
      },
      {
        id: "t14-c",
        text: "Can you wait for me?",
        pt: "Você pode me esperar?",
        reappearsIn: [
          "teens-16",
          "teens-19"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "The bus is late again.",
        pt: "O ônibus atrasou de novo."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "You're going to be late.",
        pt: "Você vai se atrasar."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I know. Can you wait for me?",
        pt: "Eu sei. Você pode me esperar?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Sure. Text me, okay?",
        pt: "Claro. Me manda mensagem, tá?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Thanks! See you soon.",
        pt: "Valeu! Até logo."
      }
    ],
    tip: {
      title: "Atrasado é “late”",
      body: "Ônibus atrasado e pessoa atrasada usam o mesmo “late”: “The bus is late”, “I'm going to be late”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que o Leo vai se atrasar?",
        options: [
          "Ele perdeu o celular",
          "Ele foi a pé",
          "O ônibus atrasou",
          "Ele acordou tarde"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "The bus is ___.",
        options: [
          "later",
          "late",
          "delay",
          "early"
        ],
        answerIndex: 1,
        pt: "O ônibus está atrasado."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Você pode me esperar?",
        words: [
          "me",
          "for",
          "wait",
          "you",
          "Can",
          "late"
        ],
        answerEn: "Can you wait for me?",
        alternatives: [
          "can you wait for me"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I'm going to be late.",
        alternatives: [
          "im going to be late",
          "i am going to be late",
          "im gonna be late"
        ]
      },
      {
        type: "speaking",
        phraseEn: "The bus is late.",
        pt: "O ônibus está atrasado.",
        alternatives: [
          "the bus is late"
        ]
      }
    ],
    production: {
      promptPt: "O ônibus atrasou. Avise um amigo e peça pra ele esperar.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “The bus is late”",
          anyOf: [
            "the bus is late"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse que vai atrasar",
          anyOf: [
            "going to be late",
            "gonna be late"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu “Can you wait for me?”",
          anyOf: [
            "can you wait for me",
            "wait for me"
          ]
        }
      ],
      exampleEn: "The bus is late. I'm going to be late. Can you wait for me?"
    }
  },
  {
    id: "teens-15",
    title: "Roupa pro show",
    track: "teens",
    level: "A1",
    stage: 4,
    order: 15,
    theme: "Roupa e elogio",
    chunks: [
      {
        id: "t15-a",
        text: "What are you wearing?",
        pt: "O que você vai vestir?",
        reappearsIn: [
          "teens-17",
          "teens-20"
        ]
      },
      {
        id: "t15-b",
        text: "I don't have anything to wear",
        pt: "Não tenho nada pra vestir",
        reappearsIn: [
          "teens-17",
          "teens-20"
        ]
      },
      {
        id: "t15-c",
        text: "You look great",
        pt: "Você está ótimo(a)",
        reappearsIn: [
          "teens-17",
          "teens-20"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "What are you wearing tonight?",
        pt: "O que você vai vestir hoje à noite?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I don't have anything to wear.",
        pt: "Não tenho nada pra vestir."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Your black shirt. You look great in it.",
        pt: "Sua camiseta preta. Você fica ótimo nela."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Really? Thanks!",
        pt: "Sério? Valeu!"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "See you at the show.",
        pt: "Te vejo no show."
      }
    ],
    tip: {
      title: "Roupa é “wear”, não “use”",
      body: "Vestir é “wear”: “What are you wearing?” Brasileiro troca por “use” — “use” é usar objeto, não roupa."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia sugere pro Leo vestir?",
        options: [
          "Um boné",
          "A camiseta preta",
          "Uma jaqueta nova",
          "A camiseta branca"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "What are you ___ tonight?",
        options: [
          "wearing",
          "using",
          "dressing clothes",
          "wear"
        ],
        answerIndex: 0,
        pt: "O que você vai vestir hoje à noite?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Não tenho nada pra vestir.",
        words: [
          "wear",
          "to",
          "anything",
          "have",
          "don't",
          "I",
          "great"
        ],
        answerEn: "I don't have anything to wear.",
        alternatives: [
          "i dont have anything to wear",
          "i do not have anything to wear"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "You look great!",
        alternatives: [
          "you look great"
        ]
      },
      {
        type: "speaking",
        phraseEn: "What are you wearing?",
        pt: "O que você vai vestir?",
        alternatives: [
          "what are you wearing"
        ]
      }
    ],
    production: {
      promptPt: "Pergunte o que seu amigo vai vestir e faça um elogio.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou com “What are you wearing?”",
          anyOf: [
            "what are you wearing"
          ]
        },
        {
          id: "c2",
          labelPt: "Elogiou com “You look great”",
          anyOf: [
            "you look great"
          ]
        },
        {
          id: "c3",
          labelPt: "Falou de uma roupa",
          anyOf: [
            "shirt",
            "dress",
            "jeans",
            "jacket",
            "black shirt"
          ]
        }
      ],
      exampleEn: "What are you wearing tonight? Your black shirt? You look great!"
    }
  },
  {
    id: "teens-16",
    title: "Treino da semana",
    track: "teens",
    level: "A1",
    stage: 4,
    order: 16,
    theme: "Esporte e rotina",
    chunks: [
      {
        id: "t16-a",
        text: "I work out three times a week",
        pt: "Eu treino três vezes por semana",
        reappearsIn: [
          "teens-18",
          "revisao"
        ]
      },
      {
        id: "t16-b",
        text: "My legs hurt",
        pt: "Minhas pernas doem",
        reappearsIn: [
          "teens-18",
          "revisao"
        ]
      },
      {
        id: "t16-c",
        text: "Let's take a break",
        pt: "Vamos fazer uma pausa",
        reappearsIn: [
          "teens-18",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "I work out three times a week.",
        pt: "Eu treino três vezes por semana."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Wow. My legs hurt just thinking.",
        pt: "Uau. Minhas pernas doem só de pensar."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Let's take a break, then.",
        pt: "Vamos fazer uma pausa, então."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Good idea. Water first.",
        pt: "Boa ideia. Água primeiro."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Keep practicing, right?",
        pt: "Continue praticando, né?"
      }
    ],
    tip: {
      title: "“Times a week” conta a rotina",
      body: "“Três vezes por semana” é “three times a week” — o “a” entra no lugar do “por”. Guarda o bloco."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quantas vezes por semana o Leo treina?",
        options: [
          "Três vezes",
          "Duas vezes",
          "Todos os dias",
          "Uma vez"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I work out three ___ a week.",
        options: [
          "time",
          "day",
          "days",
          "times"
        ],
        answerIndex: 3,
        pt: "Eu treino três vezes por semana."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Vamos fazer uma pausa.",
        words: [
          "break",
          "a",
          "take",
          "Let's",
          "legs"
        ],
        answerEn: "Let's take a break.",
        alternatives: [
          "lets take a break",
          "let us take a break"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "My legs hurt.",
        alternatives: [
          "my legs hurt"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I work out three times a week.",
        pt: "Eu treino três vezes por semana.",
        alternatives: [
          "i work out three times a week",
          "i work out 3 times a week"
        ]
      }
    ],
    production: {
      promptPt: "Conte quantas vezes você treina e proponha uma pausa.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse a frequência com “times a week”",
          anyOf: [
            "times a week"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou o treino ou a dor",
          anyOf: [
            "work out",
            "my legs hurt",
            "soccer",
            "guitar"
          ]
        },
        {
          id: "c3",
          labelPt: "Propôs “Let's take a break”",
          anyOf: [
            "lets take a break",
            "let us take a break",
            "take a break"
          ]
        }
      ],
      exampleEn: "I work out three times a week. My legs hurt. Let's take a break."
    }
  },
  {
    id: "teens-17",
    title: "Viagem da turma",
    track: "teens",
    level: "A1",
    stage: 5,
    order: 17,
    theme: "Viagem e expectativa",
    chunks: [
      {
        id: "t17-a",
        text: "Are you excited for the trip?",
        pt: "Você está animado(a) pra viagem?",
        reappearsIn: [
          "teens-19",
          "revisao"
        ]
      },
      {
        id: "t17-b",
        text: "I can't wait",
        pt: "Mal posso esperar",
        reappearsIn: [
          "teens-19",
          "revisao"
        ]
      },
      {
        id: "t17-c",
        text: "Don't forget your charger",
        pt: "Não esquece seu carregador",
        reappearsIn: [
          "teens-19",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Are you excited for the trip?",
        pt: "Você está animado pra viagem?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I can't wait! Friday, right?",
        pt: "Mal posso esperar! Sexta, né?"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Friday. Don't forget your charger.",
        pt: "Sexta. Não esquece seu carregador."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "My phone is dead without it.",
        pt: "Meu celular morre sem ele."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Exactly. See you Friday!",
        pt: "Exatamente. Até sexta!"
      }
    ],
    tip: {
      title: "“Can't wait” é animação",
      body: "“I can't wait” não é reclamação: é “mal posso esperar”. E “don't forget” é o lembrete com “não” na frente."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quando é a viagem?",
        options: [
          "No sábado",
          "Amanhã",
          "Na segunda",
          "Na sexta"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "___ forget your charger.",
        options: [
          "Not",
          "No forget",
          "Don't",
          "Do not to"
        ],
        answerIndex: 2,
        pt: "Não esquece seu carregador."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Mal posso esperar!",
        words: [
          "wait",
          "can't",
          "I",
          "trip",
          "excited"
        ],
        answerEn: "I can't wait!",
        alternatives: [
          "i cant wait",
          "i cannot wait",
          "i can not wait"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Are you excited for the trip?",
        alternatives: [
          "are you excited for the trip",
          "are you excited about the trip"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Don't forget your charger.",
        pt: "Não esquece seu carregador.",
        alternatives: [
          "dont forget your charger",
          "do not forget your charger"
        ]
      }
    ],
    production: {
      promptPt: "Fale da viagem: diga que mal pode esperar e lembre do carregador.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I can't wait”, com o “can't”",
          anyOf: [
            "i cant wait",
            "i cannot wait",
            "i can not wait"
          ]
        },
        {
          id: "c2",
          labelPt: "Lembrou com “Don't forget...”",
          anyOf: [
            "dont forget",
            "do not forget"
          ]
        },
        {
          id: "c3",
          labelPt: "Citou a viagem ou o carregador",
          anyOf: [
            "trip",
            "charger",
            "friday"
          ]
        }
      ],
      exampleEn: "I can't wait for the trip! Don't forget your charger."
    }
  },
  {
    id: "teens-18",
    title: "Festa surpresa",
    track: "teens",
    level: "A1",
    stage: 5,
    order: 18,
    theme: "Aniversário e segredo",
    chunks: [
      {
        id: "t18-a",
        text: "We're throwing a surprise party",
        pt: "Vamos fazer uma festa surpresa",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      },
      {
        id: "t18-b",
        text: "Don't tell her!",
        pt: "Não conta pra ela!",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      },
      {
        id: "t18-c",
        text: "She has no idea",
        pt: "Ela não faz ideia",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "We're throwing a surprise party for Mia.",
        pt: "Vamos fazer uma festa surpresa pra Mia."
      },
      {
        speaker: "b",
        name: "Ana",
        en: "Don't tell her!",
        pt: "Não conta pra ela!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "She has no idea.",
        pt: "Ela não faz ideia."
      },
      {
        speaker: "b",
        name: "Ana",
        en: "I'll do the music. Playlist!",
        pt: "Eu faço a música. Playlist!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Perfect. Saturday after school.",
        pt: "Perfeito. Sábado depois da aula."
      }
    ],
    tip: {
      title: "Festa se “joga” em inglês",
      body: "Fazer uma festa é “throw a party” — literalmente “jogar”. É bloco pronto, não traduz palavra por palavra."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Pra quem é a festa surpresa?",
        options: [
          "Pro Leo",
          "Pra professora",
          "Pra Mia",
          "Pra Ana"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "We're ___ a surprise party.",
        options: [
          "party",
          "throwing",
          "making do",
          "doing throw"
        ],
        answerIndex: 1,
        pt: "Vamos fazer uma festa surpresa."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Não conta pra ela!",
        words: [
          "her",
          "tell",
          "Don't",
          "party",
          "idea"
        ],
        answerEn: "Don't tell her!",
        alternatives: [
          "dont tell her",
          "do not tell her"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "She has no idea.",
        alternatives: [
          "she has no idea"
        ]
      },
      {
        type: "speaking",
        phraseEn: "We're throwing a surprise party.",
        pt: "Vamos fazer uma festa surpresa.",
        alternatives: [
          "were throwing a surprise party",
          "we are throwing a surprise party"
        ]
      }
    ],
    production: {
      promptPt: "Conte o plano da festa surpresa e peça segredo.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “We're throwing a surprise party”",
          anyOf: [
            "throwing a surprise party"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu segredo com “Don't tell...”",
          anyOf: [
            "dont tell",
            "do not tell"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse que ela não faz ideia",
          anyOf: [
            "she has no idea",
            "has no idea"
          ]
        }
      ],
      exampleEn: "We're throwing a surprise party. Don't tell her! She has no idea."
    }
  },
  {
    id: "teens-19",
    title: "Quando eu crescer",
    track: "teens",
    level: "A1",
    stage: 5,
    order: 19,
    theme: "Futuro e sonhos",
    chunks: [
      {
        id: "t19-a",
        text: "When I grow up",
        pt: "Quando eu crescer",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      },
      {
        id: "t19-b",
        text: "I want to be a teacher",
        pt: "Quero ser professor(a)",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      },
      {
        id: "t19-c",
        text: "That sounds cool",
        pt: "Isso parece legal",
        reappearsIn: [
          "teens-20",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "When I grow up...",
        pt: "Quando eu crescer..."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "I want to be a teacher.",
        pt: "Quero ser professora."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "That sounds cool!",
        pt: "Isso parece legal!"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "And you? Music?",
        pt: "E você? Música?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Maybe. I'm learning guitar.",
        pt: "Talvez. Estou aprendendo violão."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Keep practicing, then.",
        pt: "Continue praticando, então."
      }
    ],
    tip: {
      title: "Profissão leva “a”",
      body: "“Quero ser professor” é “I want to be a teacher” — com “a” antes da profissão. Sem ele, soa incompleto."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia quer ser quando crescer?",
        options: [
          "Jogadora",
          "Professora",
          "Cantora",
          "Médica"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "I want to be ___ teacher.",
        options: [
          "a",
          "an",
          "the",
          "one"
        ],
        answerIndex: 0,
        pt: "Quero ser professora."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Quando eu crescer.",
        words: [
          "up",
          "grow",
          "I",
          "When",
          "teacher"
        ],
        answerEn: "When I grow up.",
        alternatives: [
          "when i grow up"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "That sounds cool!",
        alternatives: [
          "that sounds cool"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I want to be a teacher.",
        pt: "Quero ser professor(a).",
        alternatives: [
          "i want to be a teacher"
        ]
      }
    ],
    production: {
      promptPt: "Diga o que você quer ser quando crescer e reaja ao sonho de um amigo.",
      checklist: [
        {
          id: "c1",
          labelPt: "Começou com “When I grow up”",
          anyOf: [
            "when i grow up"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse a profissão com “I want to be a...”",
          anyOf: [
            "i want to be a",
            "i want to be an"
          ]
        },
        {
          id: "c3",
          labelPt: "Reagiu com “That sounds cool”",
          anyOf: [
            "that sounds cool"
          ]
        }
      ],
      exampleEn: "When I grow up, I want to be a teacher. That sounds cool!"
    }
  },
  {
    id: "teens-20",
    title: "Último dia de aula",
    track: "teens",
    level: "A1",
    stage: 5,
    order: 20,
    theme: "Despedida e revisão",
    chunks: [
      {
        id: "t20-a",
        text: "We made it!",
        pt: "A gente conseguiu!",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      },
      {
        id: "t20-b",
        text: "Keep in touch",
        pt: "Mantém contato / não some",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      },
      {
        id: "t20-c",
        text: "See you next year",
        pt: "Até o ano que vem",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "We made it! Last day!",
        pt: "A gente conseguiu! Último dia!"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Keep in touch, okay?",
        pt: "Mantém contato, tá?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Of course. Text me tonight.",
        pt: "Claro. Me manda mensagem hoje à noite."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Send me the playlist link.",
        pt: "Me manda o link da playlist."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "See you next year, Mia!",
        pt: "Até o ano que vem, Mia!"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "See you next year!",
        pt: "Até o ano que vem!"
      }
    ],
    tip: {
      title: "“Keep in touch” é não sumir",
      body: "“Keep in touch” é o “não some, mantém contato” da despedida. Fecha o ano sem perder o amigo."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia pede pro Leo?",
        options: [
          "Pra manter contato",
          "Pra estudar mais",
          "Pra devolver o livro",
          "Pra jogar futebol"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "Keep ___ touch, okay?",
        options: [
          "on",
          "at",
          "with of",
          "in"
        ],
        answerIndex: 3,
        pt: "Mantém contato, tá?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Até o ano que vem!",
        words: [
          "year",
          "next",
          "you",
          "See",
          "touch"
        ],
        answerEn: "See you next year!",
        alternatives: [
          "see you next year"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "We made it!",
        alternatives: [
          "we made it"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Keep in touch.",
        pt: "Mantém contato.",
        alternatives: [
          "keep in touch"
        ]
      }
    ],
    production: {
      promptPt: "Despeça-se de um amigo no último dia: comemore e combine manter contato.",
      checklist: [
        {
          id: "c1",
          labelPt: "Comemorou com “We made it!”",
          anyOf: [
            "we made it"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “Keep in touch”",
          anyOf: [
            "keep in touch"
          ]
        },
        {
          id: "c3",
          labelPt: "Despediu com “See you next year”",
          anyOf: [
            "see you next year",
            "see you soon"
          ]
        }
      ],
      exampleEn: "We made it! Keep in touch. See you next year!"
    }
  }
];
