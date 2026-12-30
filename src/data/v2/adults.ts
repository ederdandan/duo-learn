import type { LessonV2 } from '../../types';

// Duo Learn v2.0 — trilha Adultos, nível A1, 20 lições (etapas 1–5).
// Micro-história por lição; 3 chunks novos com reaparição programada
// (reappearsIn: +2 e +4 lições; "revisao" nas últimas). Produção avaliada
// no aparelho por checklist (anyOf em minúsculas, sem pontuação).
export const lessons: LessonV2[] = [
  {
    "id": "adults-01",
    "title": "Pedir um lanche",
    "track": "adults",
    "level": "A1",
    "stage": 1,
    "order": 1,
    "theme": "Lanchonete",
    "chunks": [
      {
        "id": "a01-a",
        "text": "I'd like...",
        "pt": "Eu queria...",
        "reappearsIn": [
          "adults-03",
          "adults-05"
        ]
      },
      {
        "id": "a01-b",
        "text": "Can I have...?",
        "pt": "Posso pedir...? / Me vê...?",
        "reappearsIn": [
          "adults-03",
          "adults-05"
        ]
      },
      {
        "id": "a01-c",
        "text": "How much is it?",
        "pt": "Quanto custa?",
        "reappearsIn": [
          "adults-03",
          "adults-05"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Hi! What would you like?",
        "pt": "Oi! O que você queria?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'd like a cheese sandwich, please.",
        "pt": "Eu queria um sanduíche de queijo, por favor."
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Anything to drink?",
        "pt": "Algo para beber?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Can I have an orange juice?",
        "pt": "Me vê um suco de laranja?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "How much is it?",
        "pt": "Quanto custa?"
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Twelve dollars.",
        "pt": "Doze dólares."
      }
    ],
    "tip": {
      "title": "“I'd like” é o “eu queria” educado",
      "body": "“I want” soa como ordem de criança. Em lanchonete e restaurante, peça com “I'd like”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a pessoa pediu para beber?",
        "options": [
          "Uma água",
          "Um refrigerante",
          "Um suco de laranja",
          "Um café"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "___ like a cheese sandwich, please.",
        "options": [
          "I do",
          "I'd",
          "I have",
          "I am"
        ],
        "answerIndex": 1,
        "pt": "Eu queria um sanduíche de queijo, por favor."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Eu queria um sanduíche de queijo, por favor.”",
        "words": [
          "like",
          "want",
          "cheese",
          "the",
          "please",
          "sandwich",
          "a",
          "I'd"
        ],
        "answerEn": "I'd like a cheese sandwich please",
        "alternatives": [
          "I'd like a cheese sandwich please",
          "I would like a cheese sandwich please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Can I have an orange juice?",
        "alternatives": [
          "Can I have an orange juice?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "How much is it?",
        "pt": "Quanto custa?",
        "alternatives": [
          "How much is it?",
          "how much is this"
        ]
      }
    ],
    "production": {
      "promptPt": "Você está numa lanchonete: peça um café e pergunte o preço.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu com educação (I'd like / Can I have)",
          "anyOf": [
            "id like",
            "i would like",
            "can i have"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu o café",
          "anyOf": [
            "coffee"
          ]
        },
        {
          "id": "c3",
          "labelPt": "Perguntou o preço",
          "anyOf": [
            "how much is it",
            "how much is this"
          ]
        }
      ],
      "exampleEn": "I'd like a coffee, please. How much is it?"
    }
  },
  {
    "id": "adults-02",
    "title": "Se apresentando",
    "track": "adults",
    "level": "A1",
    "stage": 1,
    "order": 2,
    "theme": "Apresentação",
    "chunks": [
      {
        "id": "a02-a",
        "text": "My name is...",
        "pt": "Meu nome é...",
        "reappearsIn": [
          "adults-04",
          "adults-06"
        ]
      },
      {
        "id": "a02-b",
        "text": "I'm from Brazil",
        "pt": "Sou do Brasil",
        "reappearsIn": [
          "adults-04",
          "adults-06"
        ]
      },
      {
        "id": "a02-c",
        "text": "Nice to meet you",
        "pt": "Prazer em conhecer você",
        "reappearsIn": [
          "adults-04",
          "adults-06"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Sarah",
        "en": "Hi! I'm Sarah. What's your name?",
        "pt": "Oi! Sou a Sarah. Qual é o seu nome?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "My name is Carlos. I'm from Brazil.",
        "pt": "Meu nome é Carlos. Sou do Brasil."
      },
      {
        "speaker": "b",
        "name": "Sarah",
        "en": "Nice to meet you, Carlos.",
        "pt": "Prazer em conhecer você, Carlos."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Nice to meet you too.",
        "pt": "O prazer é meu também."
      },
      {
        "speaker": "b",
        "name": "Sarah",
        "en": "Are you here on vacation?",
        "pt": "Você está aqui de férias?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Yes, for two weeks. I'd like to visit the museum.",
        "pt": "Sim, por duas semanas. Eu queria visitar o museu."
      }
    ],
    "tip": {
      "title": "Idade não é “have”",
      "body": "Para idade, use “I am 30 years old” — nunca “I have 30 years”, que é tradução literal do português."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "De onde o Carlos é?",
        "options": [
          "Do Brasil",
          "Da Espanha",
          "Dos Estados Unidos",
          "De Portugal"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "I ___ from Brazil.",
        "options": [
          "do",
          "is",
          "have",
          "am"
        ],
        "answerIndex": 3,
        "pt": "Sou do Brasil."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Meu nome é Carlos.”",
        "words": [
          "name",
          "Carlos",
          "have",
          "is",
          "the",
          "My"
        ],
        "answerEn": "My name is Carlos",
        "alternatives": [
          "My name is Carlos"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Nice to meet you, Carlos.",
        "alternatives": [
          "Nice to meet you, Carlos."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I'm from Brazil.",
        "pt": "Sou do Brasil.",
        "alternatives": [
          "I'm from Brazil.",
          "I am from Brazil.",
          "i am from brazil"
        ]
      }
    ],
    "production": {
      "promptPt": "Apresente-se a uma pessoa nova: diga seu nome, de onde você é e que é um prazer conhecê-la.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse o nome",
          "anyOf": [
            "my name is",
            "i am",
            "im"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse de onde é",
          "anyOf": [
            "im from",
            "i am from",
            "from brazil"
          ]
        },
        {
          "id": "c3",
          "labelPt": "Disse que é um prazer",
          "anyOf": [
            "nice to meet you"
          ]
        }
      ],
      "exampleEn": "My name is Ana. I'm from Brazil. Nice to meet you."
    }
  },
  {
    "id": "adults-03",
    "title": "Jantar a dois",
    "track": "adults",
    "level": "A1",
    "stage": 1,
    "order": 3,
    "theme": "Restaurante",
    "chunks": [
      {
        "id": "a03-a",
        "text": "A table for two",
        "pt": "Uma mesa para dois",
        "reappearsIn": [
          "adults-05",
          "adults-07"
        ]
      },
      {
        "id": "a03-b",
        "text": "Is it spicy?",
        "pt": "É apimentado?",
        "reappearsIn": [
          "adults-05",
          "adults-07"
        ]
      },
      {
        "id": "a03-c",
        "text": "The check, please",
        "pt": "A conta, por favor",
        "reappearsIn": [
          "adults-05",
          "adults-07"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hi! A table for two, please.",
        "pt": "Oi! Uma mesa para dois, por favor."
      },
      {
        "speaker": "b",
        "name": "Garçom",
        "en": "Of course. This way, please.",
        "pt": "Claro. Por aqui, por favor."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'd like the chicken. Is it spicy?",
        "pt": "Eu queria o frango. É apimentado?"
      },
      {
        "speaker": "b",
        "name": "Garçom",
        "en": "A little. Is that okay?",
        "pt": "Um pouco. Tudo bem?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Yes, that's fine. Can I have some water?",
        "pt": "Sim, tudo bem. Me vê uma água?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "The check, please.",
        "pt": "A conta, por favor."
      }
    ],
    "tip": {
      "title": "Conta é “check”, não “account”",
      "body": "No restaurante americano, peça “The check, please”. “Account” é conta de banco."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Para quantas pessoas é a mesa?",
        "options": [
          "Três",
          "Quatro",
          "Uma",
          "Duas"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "A table ___ two, please.",
        "options": [
          "to",
          "with",
          "for",
          "of"
        ],
        "answerIndex": 2,
        "pt": "Uma mesa para dois, por favor."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “A conta, por favor.”",
        "words": [
          "bill",
          "check",
          "please",
          "The",
          "account"
        ],
        "answerEn": "The check please",
        "alternatives": [
          "The check please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I'd like the chicken.",
        "alternatives": [
          "I'd like the chicken.",
          "I would like the chicken."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Is it spicy?",
        "pt": "É apimentado?",
        "alternatives": [
          "Is it spicy?"
        ]
      }
    ],
    "production": {
      "promptPt": "No restaurante: peça uma mesa para três e, no fim, peça a conta.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu a mesa para três",
          "anyOf": [
            "table for three",
            "table for 3"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu a conta",
          "anyOf": [
            "the check please",
            "check please"
          ]
        }
      ],
      "exampleEn": "A table for three, please. The check, please."
    }
  },
  {
    "id": "adults-04",
    "title": "Comprando uma camiseta",
    "track": "adults",
    "level": "A1",
    "stage": 1,
    "order": 4,
    "theme": "Compras",
    "chunks": [
      {
        "id": "a04-a",
        "text": "I'm looking for...",
        "pt": "Estou procurando...",
        "reappearsIn": [
          "adults-06",
          "adults-08"
        ]
      },
      {
        "id": "a04-b",
        "text": "Do you have a smaller size?",
        "pt": "Você tem um tamanho menor?",
        "reappearsIn": [
          "adults-06",
          "adults-08"
        ]
      },
      {
        "id": "a04-c",
        "text": "I'll take it",
        "pt": "Vou levar",
        "reappearsIn": [
          "adults-06",
          "adults-08"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "Hi! Can I help you?",
        "pt": "Oi! Posso ajudar?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'm looking for a blue shirt.",
        "pt": "Estou procurando uma camiseta azul."
      },
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "Here you are. Size medium.",
        "pt": "Aqui está. Tamanho médio."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Do you have a smaller size?",
        "pt": "Você tem um tamanho menor?"
      },
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "Yes. This one is small.",
        "pt": "Sim. Esta é pequena."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Perfect. I'll take it. How much is it?",
        "pt": "Perfeito. Vou levar. Quanto custa?"
      }
    ],
    "tip": {
      "title": "Adjetivo vem antes do nome",
      "body": "“Blue shirt” (camiseta azul): a cor vem antes, ao contrário do português. Nunca “shirt blue”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a pessoa está procurando?",
        "options": [
          "Uma camisa vermelha",
          "Uma camiseta azul",
          "Um sapato pequeno",
          "Uma calça azul"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "I'm looking ___ a blue shirt.",
        "options": [
          "for",
          "at",
          "of",
          "to"
        ],
        "answerIndex": 0,
        "pt": "Estou procurando uma camiseta azul."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Estou procurando uma camiseta azul.”",
        "words": [
          "looking",
          "a",
          "shirt",
          "blue",
          "want",
          "for",
          "the",
          "I'm"
        ],
        "answerEn": "I'm looking for a blue shirt",
        "alternatives": [
          "I'm looking for a blue shirt",
          "I am looking for a blue shirt"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Do you have a smaller size?",
        "alternatives": [
          "Do you have a smaller size?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I'll take it.",
        "pt": "Vou levar.",
        "alternatives": [
          "I'll take it.",
          "I will take it.",
          "i will take it"
        ]
      }
    ],
    "production": {
      "promptPt": "Na loja: diga que procura um chapéu preto e que vai levar.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse o que procura",
          "anyOf": [
            "im looking for",
            "i am looking for"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Falou do chapéu preto",
          "anyOf": [
            "black hat"
          ]
        },
        {
          "id": "c3",
          "labelPt": "Disse que vai levar",
          "anyOf": [
            "ill take it",
            "i will take it"
          ]
        }
      ],
      "exampleEn": "I'm looking for a black hat. I'll take it."
    }
  },
  {
    "id": "adults-05",
    "title": "Chegando ao hotel",
    "track": "adults",
    "level": "A1",
    "stage": 2,
    "order": 5,
    "theme": "Hotel",
    "chunks": [
      {
        "id": "a05-a",
        "text": "I have a reservation",
        "pt": "Tenho uma reserva",
        "reappearsIn": [
          "adults-07",
          "adults-09"
        ]
      },
      {
        "id": "a05-b",
        "text": "What time is breakfast?",
        "pt": "A que horas é o café da manhã?",
        "reappearsIn": [
          "adults-07",
          "adults-09"
        ]
      },
      {
        "id": "a05-c",
        "text": "It's too cold",
        "pt": "Está frio demais",
        "reappearsIn": [
          "adults-07",
          "adults-09"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hi! I have a reservation. My name is Carlos.",
        "pt": "Oi! Tenho uma reserva. Meu nome é Carlos."
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "Welcome! Room 204, on the second floor.",
        "pt": "Bem-vindo! Quarto 204, no segundo andar."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. What time is breakfast?",
        "pt": "Obrigado. A que horas é o café da manhã?"
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "From seven to ten.",
        "pt": "Das sete às dez."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Can I have an extra blanket? It's too cold.",
        "pt": "Posso pegar um cobertor extra? Está frio demais."
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "Of course. One moment.",
        "pt": "Claro. Um momento."
      }
    ],
    "tip": {
      "title": "“Too” é “demais”, não “também”",
      "body": "“Too cold” = frio demais. “Também” no fim da frase é “too”, mas no meio é exagero: “too hot”, “too big”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "A que horas termina o café da manhã?",
        "options": [
          "Às nove",
          "Às dez",
          "Às sete",
          "Às oito"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "What time ___ breakfast?",
        "options": [
          "has",
          "are",
          "does",
          "is"
        ],
        "answerIndex": 3,
        "pt": "A que horas é o café da manhã?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Tenho uma reserva.”",
        "words": [
          "am",
          "the",
          "have",
          "reservation",
          "a",
          "I"
        ],
        "answerEn": "I have a reservation",
        "alternatives": [
          "I have a reservation"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I have a reservation.",
        "alternatives": [
          "I have a reservation.",
          "i have reservation"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "What time is breakfast?",
        "pt": "A que horas é o café da manhã?",
        "alternatives": [
          "What time is breakfast?"
        ]
      }
    ],
    "production": {
      "promptPt": "Na recepção: diga que tem uma reserva e pergunte a que horas é o café da manhã.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Falou da reserva",
          "anyOf": [
            "i have a reservation",
            "have a reservation"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Perguntou do café da manhã",
          "anyOf": [
            "what time is breakfast"
          ]
        }
      ],
      "exampleEn": "Hi! I have a reservation. What time is breakfast?"
    }
  },
  {
    "id": "adults-06",
    "title": "Pegando o ônibus",
    "track": "adults",
    "level": "A1",
    "stage": 2,
    "order": 6,
    "theme": "Transporte",
    "chunks": [
      {
        "id": "a06-a",
        "text": "Where is the bus stop?",
        "pt": "Onde fica o ponto de ônibus?",
        "reappearsIn": [
          "adults-08",
          "adults-10"
        ]
      },
      {
        "id": "a06-b",
        "text": "Does this bus go downtown?",
        "pt": "Este ônibus vai para o centro?",
        "reappearsIn": [
          "adults-08",
          "adults-10"
        ]
      },
      {
        "id": "a06-c",
        "text": "Please stop here",
        "pt": "Pare aqui, por favor",
        "reappearsIn": [
          "adults-08",
          "adults-10"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Excuse me. Where is the bus stop?",
        "pt": "Com licença. Onde fica o ponto de ônibus?"
      },
      {
        "speaker": "b",
        "name": "Moradora",
        "en": "Over there, next to the bank.",
        "pt": "Ali, ao lado do banco."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. Does this bus go downtown?",
        "pt": "Obrigado. Este ônibus vai para o centro?"
      },
      {
        "speaker": "b",
        "name": "Motorista",
        "en": "Yes, it does. Two dollars.",
        "pt": "Vai, sim. Dois dólares."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Can I have a day pass? How much is it?",
        "pt": "Posso pegar um passe do dia? Quanto custa?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Please stop here. Thank you!",
        "pt": "Pare aqui, por favor. Obrigado!"
      }
    ],
    "tip": {
      "title": "“Does” para ele/ela/coisa",
      "body": "“Does this bus go...?” — com ônibus, ele ou ela, a pergunta começa com “does”, não “do”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Para onde a pessoa quer ir de ônibus?",
        "options": [
          "Para o aeroporto",
          "Para o hotel",
          "Para o banco",
          "Para o centro"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "___ this bus go downtown?",
        "options": [
          "Do",
          "Does",
          "Has",
          "Is"
        ],
        "answerIndex": 1,
        "pt": "Este ônibus vai para o centro?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Onde fica o ponto de ônibus?”",
        "words": [
          "does",
          "goes",
          "is",
          "bus",
          "stop",
          "the",
          "Where"
        ],
        "answerEn": "Where is the bus stop",
        "alternatives": [
          "Where is the bus stop"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Does this bus go downtown?",
        "alternatives": [
          "Does this bus go downtown?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Please stop here.",
        "pt": "Pare aqui, por favor.",
        "alternatives": [
          "Please stop here.",
          "Stop here.",
          "stop here please"
        ]
      }
    ],
    "production": {
      "promptPt": "Pergunte onde fica o ponto de ônibus e se este ônibus vai para o centro.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou do ponto",
          "anyOf": [
            "where is the bus stop"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Perguntou se vai ao centro",
          "anyOf": [
            "does this bus go downtown",
            "bus go downtown"
          ]
        }
      ],
      "exampleEn": "Where is the bus stop? Does this bus go downtown?"
    }
  },
  {
    "id": "adults-07",
    "title": "Pedindo direções",
    "track": "adults",
    "level": "A1",
    "stage": 2,
    "order": 7,
    "theme": "Direções",
    "chunks": [
      {
        "id": "a07-a",
        "text": "Excuse me, where is...?",
        "pt": "Com licença, onde fica...?",
        "reappearsIn": [
          "adults-09",
          "adults-11"
        ]
      },
      {
        "id": "a07-b",
        "text": "Go straight",
        "pt": "Siga em frente",
        "reappearsIn": [
          "adults-09",
          "adults-11"
        ]
      },
      {
        "id": "a07-c",
        "text": "It's on the left",
        "pt": "Fica à esquerda",
        "reappearsIn": [
          "adults-09",
          "adults-11"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Excuse me, where is the museum? I'm looking for it.",
        "pt": "Com licença, onde fica o museu? Estou procurando ele."
      },
      {
        "speaker": "b",
        "name": "Morador",
        "en": "Go straight for two blocks.",
        "pt": "Siga em frente por duas quadras."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "And then?",
        "pt": "E depois?"
      },
      {
        "speaker": "b",
        "name": "Morador",
        "en": "Turn right. It's on the left.",
        "pt": "Vire à direita. Fica à esquerda."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Is it far?",
        "pt": "É longe?"
      },
      {
        "speaker": "b",
        "name": "Morador",
        "en": "No, five minutes on foot.",
        "pt": "Não, cinco minutos a pé."
      }
    ],
    "tip": {
      "title": "“Actually” não é “atualmente”",
      "body": "“Actually” significa “na verdade”. “Atualmente” é “now” ou “currently” — falso amigo clássico."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quanto tempo leva até o museu a pé?",
        "options": [
          "Cinco minutos",
          "Duas quadras de carro",
          "É longe demais",
          "Dez minutos"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "It's ___ the left.",
        "options": [
          "on",
          "at",
          "in",
          "to"
        ],
        "answerIndex": 0,
        "pt": "Fica à esquerda."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Com licença, onde fica o museu?”",
        "words": [
          "does",
          "far",
          "me",
          "is",
          "museum",
          "the",
          "where",
          "Excuse"
        ],
        "answerEn": "Excuse me where is the museum",
        "alternatives": [
          "Excuse me where is the museum"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Go straight for two blocks.",
        "alternatives": [
          "Go straight for two blocks.",
          "go straight 2 blocks"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "It's on the left.",
        "pt": "Fica à esquerda.",
        "alternatives": [
          "It's on the left.",
          "It is on the left.",
          "it is on the left"
        ]
      }
    ],
    "production": {
      "promptPt": "Pare uma pessoa na rua e pergunte onde fica a estação.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu licença",
          "anyOf": [
            "excuse me"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Perguntou onde fica a estação",
          "anyOf": [
            "where is the station"
          ]
        }
      ],
      "exampleEn": "Excuse me, where is the station?"
    }
  },
  {
    "id": "adults-08",
    "title": "No mercado",
    "track": "adults",
    "level": "A1",
    "stage": 2,
    "order": 8,
    "theme": "Mercado",
    "chunks": [
      {
        "id": "a08-a",
        "text": "Where can I find...?",
        "pt": "Onde encontro...?",
        "reappearsIn": [
          "adults-10",
          "adults-12"
        ]
      },
      {
        "id": "a08-b",
        "text": "That's all, thanks",
        "pt": "É só isso, obrigado",
        "reappearsIn": [
          "adults-10",
          "adults-12"
        ]
      },
      {
        "id": "a08-c",
        "text": "By card, please",
        "pt": "No cartão, por favor",
        "reappearsIn": [
          "adults-10",
          "adults-12"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Excuse me. Where can I find the rice?",
        "pt": "Com licença. Onde encontro o arroz?"
      },
      {
        "speaker": "b",
        "name": "Funcionário",
        "en": "Aisle three, on the right.",
        "pt": "Corredor três, à direita."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. I'd like two bags of rice.",
        "pt": "Obrigado. Eu queria dois pacotes de arroz."
      },
      {
        "speaker": "b",
        "name": "Caixa",
        "en": "Anything else?",
        "pt": "Mais alguma coisa?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "That's all, thanks. How much is it?",
        "pt": "É só isso, obrigado. Quanto custa?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "By card, please.",
        "pt": "No cartão, por favor."
      }
    ],
    "tip": {
      "title": "“Aisle” se fala “ail”",
      "body": "Corredor de mercado é “aisle”, com pronúncia bem diferente da escrita. Na dúvida, aponte e pergunte “Where can I find...?”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Em que corredor fica o arroz?",
        "options": [
          "Corredor um",
          "Ao lado do caixa",
          "Corredor três",
          "Corredor dois"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "Where can I ___ the rice?",
        "options": [
          "meet",
          "look",
          "find",
          "search"
        ],
        "answerIndex": 2,
        "pt": "Onde encontro o arroz?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Onde encontro o café?”",
        "words": [
          "can",
          "does",
          "look",
          "find",
          "coffee",
          "the",
          "I",
          "Where"
        ],
        "answerEn": "Where can I find the coffee",
        "alternatives": [
          "Where can I find the coffee"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "That's all, thanks.",
        "alternatives": [
          "That's all, thanks.",
          "That is all, thanks.",
          "that is all thanks",
          "thats all thanks"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "By card, please.",
        "pt": "No cartão, por favor.",
        "alternatives": [
          "By card, please.",
          "By card.",
          "card please",
          "by card"
        ]
      }
    ],
    "production": {
      "promptPt": "No mercado: pergunte onde fica o leite e diga que é só isso.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou onde fica o leite",
          "anyOf": [
            "where can i find the milk",
            "where is the milk"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que é só isso",
          "anyOf": [
            "thats all",
            "that is all"
          ]
        }
      ],
      "exampleEn": "Where can I find the milk? That's all, thanks."
    }
  },
  {
    "id": "adults-09",
    "title": "Marcando um horário",
    "track": "adults",
    "level": "A1",
    "stage": 3,
    "order": 9,
    "theme": "Telefone",
    "chunks": [
      {
        "id": "a09-a",
        "text": "Can I speak to...?",
        "pt": "Posso falar com...?",
        "reappearsIn": [
          "adults-11",
          "adults-13"
        ]
      },
      {
        "id": "a09-b",
        "text": "What time works for you?",
        "pt": "Que horário funciona para você?",
        "reappearsIn": [
          "adults-11",
          "adults-13"
        ]
      },
      {
        "id": "a09-c",
        "text": "See you tomorrow",
        "pt": "Até amanhã",
        "reappearsIn": [
          "adults-11",
          "adults-13"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hello. Can I speak to Maria?",
        "pt": "Olá. Posso falar com a Maria?"
      },
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Speaking. Hi, Carlos!",
        "pt": "É ela. Oi, Carlos!"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hi! I'd like to meet tomorrow.",
        "pt": "Oi! Eu queria me encontrar amanhã."
      },
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Sure. What time works for you?",
        "pt": "Claro. Que horário funciona para você?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "At three, at the coffee shop.",
        "pt": "Às três, no café."
      },
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Perfect. See you tomorrow!",
        "pt": "Perfeito. Até amanhã!"
      }
    ],
    "tip": {
      "title": "Hora marcada é “at”",
      "body": "“At three” (às três), “at noon” (ao meio-dia). Dia da semana é “on”: “on Monday”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Onde eles vão se encontrar?",
        "options": [
          "No hotel",
          "Na casa da Maria",
          "No escritório",
          "No café"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "See you ___ three.",
        "options": [
          "at",
          "on",
          "to",
          "in"
        ],
        "answerIndex": 0,
        "pt": "Até às três."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Posso falar com a Maria?”",
        "words": [
          "I",
          "to",
          "Maria",
          "with",
          "talk",
          "speak",
          "Can"
        ],
        "answerEn": "Can I speak to Maria",
        "alternatives": [
          "Can I speak to Maria"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "What time works for you?",
        "alternatives": [
          "What time works for you?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "See you tomorrow.",
        "pt": "Até amanhã.",
        "alternatives": [
          "See you tomorrow."
        ]
      }
    ],
    "production": {
      "promptPt": "Ligue para o João: peça para falar com ele e despeça-se até amanhã.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu para falar com o João",
          "anyOf": [
            "can i speak to joao",
            "speak to joao"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Despediu-se até amanhã",
          "anyOf": [
            "see you tomorrow"
          ]
        }
      ],
      "exampleEn": "Hello. Can I speak to Joao? See you tomorrow."
    }
  },
  {
    "id": "adults-10",
    "title": "No trabalho",
    "track": "adults",
    "level": "A1",
    "stage": 3,
    "order": 10,
    "theme": "Trabalho",
    "chunks": [
      {
        "id": "a10-a",
        "text": "Can you send me...?",
        "pt": "Você pode me enviar...?",
        "reappearsIn": [
          "adults-12",
          "adults-14"
        ]
      },
      {
        "id": "a10-b",
        "text": "I can't talk now",
        "pt": "Não posso falar agora",
        "reappearsIn": [
          "adults-12",
          "adults-14"
        ]
      },
      {
        "id": "a10-c",
        "text": "Let me check",
        "pt": "Deixa eu verificar",
        "reappearsIn": [
          "adults-12",
          "adults-14"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Chefe",
        "en": "Carlos, can you send me the report?",
        "pt": "Carlos, você pode me enviar o relatório?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Sure. Let me check my email.",
        "pt": "Claro. Deixa eu verificar meu e-mail."
      },
      {
        "speaker": "b",
        "name": "Colega",
        "en": "Carlos, can I borrow your pen?",
        "pt": "Carlos, posso pegar sua caneta emprestada?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Sorry, I can't talk now. I'm in a meeting.",
        "pt": "Desculpe, não posso falar agora. Estou em reunião."
      },
      {
        "speaker": "b",
        "name": "Colega",
        "en": "No problem. Later, then.",
        "pt": "Sem problema. Depois, então."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Can you send me a message?",
        "pt": "Você pode me enviar uma mensagem?"
      }
    ],
    "tip": {
      "title": "“Can't” precisa do “not” escondido",
      "body": "“I can't talk” é “não posso falar” — sem o “n't”, vira o contrário. E “borrow” é pegar emprestado; “lend”, emprestar."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Por que o Carlos não pode falar com o colega?",
        "options": [
          "Está almoçando",
          "Está em reunião",
          "Está de férias",
          "Está doente"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "Sorry, I ___ talk now.",
        "options": [
          "can",
          "do",
          "can't",
          "am"
        ],
        "answerIndex": 2,
        "pt": "Desculpe, não posso falar agora."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Você pode me enviar o relatório?”",
        "words": [
          "you",
          "me",
          "report",
          "to me",
          "for",
          "the",
          "send",
          "Can"
        ],
        "answerEn": "Can you send me the report",
        "alternatives": [
          "Can you send me the report"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I can't talk now.",
        "alternatives": [
          "I can't talk now.",
          "I cannot talk now.",
          "i cannot talk now",
          "i can not talk now"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Let me check.",
        "pt": "Deixa eu verificar.",
        "alternatives": [
          "Let me check."
        ]
      }
    ],
    "production": {
      "promptPt": "Um colega chama você na reunião: diga que não pode falar agora e peça uma mensagem.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse que não pode falar, com negação",
          "anyOf": [
            "i cant talk now",
            "i cannot talk now",
            "i can not talk now",
            "cant talk",
            "cannot talk"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu uma mensagem",
          "anyOf": [
            "send me a message",
            "can you send me"
          ]
        }
      ],
      "exampleEn": "Sorry, I can't talk now. Can you send me a message?"
    }
  },
  {
    "id": "adults-11",
    "title": "Dor de cabeça",
    "track": "adults",
    "level": "A1",
    "stage": 3,
    "order": 11,
    "theme": "Saúde",
    "chunks": [
      {
        "id": "a11-a",
        "text": "I have a headache",
        "pt": "Estou com dor de cabeça",
        "reappearsIn": [
          "adults-13",
          "adults-15"
        ]
      },
      {
        "id": "a11-b",
        "text": "It hurts here",
        "pt": "Dói aqui",
        "reappearsIn": [
          "adults-13",
          "adults-15"
        ]
      },
      {
        "id": "a11-c",
        "text": "Since yesterday",
        "pt": "Desde ontem",
        "reappearsIn": [
          "adults-13",
          "adults-15"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Médica",
        "en": "Hello. How can I help you?",
        "pt": "Olá. Como posso ajudar?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I have a headache, doctor.",
        "pt": "Estou com dor de cabeça, doutora."
      },
      {
        "speaker": "b",
        "name": "Médica",
        "en": "Since when?",
        "pt": "Desde quando?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Since yesterday. It hurts here.",
        "pt": "Desde ontem. Dói aqui."
      },
      {
        "speaker": "b",
        "name": "Médica",
        "en": "Take this twice a day.",
        "pt": "Tome isto duas vezes ao dia."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. Can I have some water?",
        "pt": "Obrigado. Posso pegar uma água?"
      }
    ],
    "tip": {
      "title": "Dor é “ache” no fim da palavra",
      "body": "“Headache” (cabeça), “toothache” (dente), “backache” (costas). E é “I have a headache”, com “a”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Desde quando a pessoa está com dor?",
        "options": [
          "Desde hoje cedo",
          "Desde o almoço",
          "Desde ontem",
          "Desde a semana passada"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "I have ___ headache.",
        "options": [
          "an",
          "the",
          "one",
          "a"
        ],
        "answerIndex": 3,
        "pt": "Estou com dor de cabeça."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Estou com dor de cabeça.”",
        "words": [
          "have",
          "pain",
          "am",
          "headache",
          "a",
          "I"
        ],
        "answerEn": "I have a headache",
        "alternatives": [
          "I have a headache"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "It hurts here.",
        "alternatives": [
          "It hurts here."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Since yesterday.",
        "pt": "Desde ontem.",
        "alternatives": [
          "Since yesterday."
        ]
      }
    ],
    "production": {
      "promptPt": "No médico: diga que está com dor nas costas desde ontem. (costas = back)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Falou da dor nas costas",
          "anyOf": [
            "i have a backache",
            "back hurts",
            "pain in my back"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse desde quando",
          "anyOf": [
            "since yesterday"
          ]
        }
      ],
      "exampleEn": "I have a backache since yesterday."
    }
  },
  {
    "id": "adults-12",
    "title": "Clima e planos",
    "track": "adults",
    "level": "A1",
    "stage": 3,
    "order": 12,
    "theme": "Clima",
    "chunks": [
      {
        "id": "a12-a",
        "text": "It's going to rain",
        "pt": "Vai chover",
        "reappearsIn": [
          "adults-14",
          "adults-16"
        ]
      },
      {
        "id": "a12-b",
        "text": "Let's go tomorrow",
        "pt": "Vamos amanhã",
        "reappearsIn": [
          "adults-14",
          "adults-16"
        ]
      },
      {
        "id": "a12-c",
        "text": "What do you think?",
        "pt": "O que você acha?",
        "reappearsIn": [
          "adults-14",
          "adults-16"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Look at the sky. It's going to rain.",
        "pt": "Olha o céu. Vai chover."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Oh no. The park today is a bad idea.",
        "pt": "Ah, não. O parque hoje é má ideia."
      },
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Let's go tomorrow. What do you think?",
        "pt": "Vamos amanhã. O que você acha?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Good idea. In the morning?",
        "pt": "Boa ideia. De manhã?"
      },
      {
        "speaker": "b",
        "name": "Maria",
        "en": "Yes, at nine. Bring water.",
        "pt": "Sim, às nove. Traga água."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Perfect. See you tomorrow!",
        "pt": "Perfeito. Até amanhã!"
      }
    ],
    "tip": {
      "title": "Tempo/clima começa com “it's”",
      "body": "“It's hot”, “It's cold”, “It's going to rain”. Em inglês, clima sempre pede esse “it's” na frente."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Por que eles adiaram o parque?",
        "options": [
          "Porque vai chover",
          "Porque o parque fechou",
          "Porque está frio",
          "Porque é longe"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "___ going to rain.",
        "options": [
          "Has",
          "It's",
          "Is",
          "Does"
        ],
        "answerIndex": 1,
        "pt": "Vai chover."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Vamos amanhã.”",
        "words": [
          "we",
          "go",
          "tomorrow",
          "Let's",
          "to"
        ],
        "answerEn": "Let's go tomorrow",
        "alternatives": [
          "Let's go tomorrow",
          "Let us go tomorrow"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "It's going to rain.",
        "alternatives": [
          "It's going to rain.",
          "It is going to rain.",
          "it is going to rain"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "What do you think?",
        "pt": "O que você acha?",
        "alternatives": [
          "What do you think?"
        ]
      }
    ],
    "production": {
      "promptPt": "Está nublado: avise que vai chover e sugira ir amanhã.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Avisou da chuva",
          "anyOf": [
            "its going to rain",
            "it is going to rain",
            "going to rain"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Sugeriu amanhã",
          "anyOf": [
            "lets go tomorrow",
            "go tomorrow"
          ]
        }
      ],
      "exampleEn": "It's going to rain. Let's go tomorrow."
    }
  },
  {
    "id": "adults-13",
    "title": "No aeroporto",
    "track": "adults",
    "level": "A1",
    "stage": 4,
    "order": 13,
    "theme": "Viagem",
    "chunks": [
      {
        "id": "a13-a",
        "text": "Where is gate...?",
        "pt": "Onde fica o portão...?",
        "reappearsIn": [
          "adults-15",
          "adults-17"
        ]
      },
      {
        "id": "a13-b",
        "text": "My flight is late",
        "pt": "Meu voo está atrasado",
        "reappearsIn": [
          "adults-15",
          "adults-17"
        ]
      },
      {
        "id": "a13-c",
        "text": "I lost my bag",
        "pt": "Perdi minha mala",
        "reappearsIn": [
          "adults-15",
          "adults-17"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Excuse me, where is gate twelve?",
        "pt": "Com licença, onde fica o portão doze?"
      },
      {
        "speaker": "b",
        "name": "Funcionária",
        "en": "Gate twelve is over there.",
        "pt": "O portão doze fica ali."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. My flight is late, right?",
        "pt": "Obrigado. Meu voo está atrasado, né?"
      },
      {
        "speaker": "b",
        "name": "Funcionária",
        "en": "Yes, thirty minutes late.",
        "pt": "Sim, trinta minutos de atraso."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Oh no. And I lost my bag!",
        "pt": "Ah, não. E eu perdi minha mala!"
      },
      {
        "speaker": "b",
        "name": "Funcionária",
        "en": "Don't worry. Let me check.",
        "pt": "Não se preocupe. Deixa eu verificar."
      }
    ],
    "tip": {
      "title": "Número de portão se fala, não se lê",
      "body": "“Gate twelve” e também “gate 12” na escrita. Ouvindo, prepare-se para o número falado."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quanto tempo o voo está atrasado?",
        "options": [
          "Trinta minutos",
          "Vinte minutos",
          "Uma hora",
          "Dez minutos"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "My flight ___ late.",
        "options": [
          "has",
          "does",
          "is",
          "are"
        ],
        "answerIndex": 2,
        "pt": "Meu voo está atrasado."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Perdi minha mala.”",
        "words": [
          "lost",
          "bag",
          "my",
          "the",
          "lose",
          "I"
        ],
        "answerEn": "I lost my bag",
        "alternatives": [
          "I lost my bag"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Where is gate twelve?",
        "alternatives": [
          "Where is gate twelve?",
          "where is gate 12"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "My flight is late.",
        "pt": "Meu voo está atrasado.",
        "alternatives": [
          "My flight is late."
        ]
      }
    ],
    "production": {
      "promptPt": "No aeroporto: pergunte onde fica o portão cinco e diga que perdeu sua mala.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou do portão cinco",
          "anyOf": [
            "where is gate five",
            "where is gate 5"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que perdeu a mala",
          "anyOf": [
            "i lost my bag",
            "lost my bag"
          ]
        }
      ],
      "exampleEn": "Excuse me, where is gate five? I lost my bag."
    }
  },
  {
    "id": "adults-14",
    "title": "Problema no quarto",
    "track": "adults",
    "level": "A1",
    "stage": 4,
    "order": 14,
    "theme": "Hotel",
    "chunks": [
      {
        "id": "a14-a",
        "text": "The shower doesn't work",
        "pt": "O chuveiro não funciona",
        "reappearsIn": [
          "adults-16",
          "adults-18"
        ]
      },
      {
        "id": "a14-b",
        "text": "Can someone fix it?",
        "pt": "Alguém pode consertar?",
        "reappearsIn": [
          "adults-16",
          "adults-18"
        ]
      },
      {
        "id": "a14-c",
        "text": "As soon as possible",
        "pt": "O quanto antes",
        "reappearsIn": [
          "adults-16",
          "adults-18"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hello, this is room 204. I have a reservation.",
        "pt": "Olá, aqui é o quarto 204. Tenho uma reserva."
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "Hello! How can I help you?",
        "pt": "Olá! Como posso ajudar?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "The shower doesn't work.",
        "pt": "O chuveiro não funciona."
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "I'm so sorry about that.",
        "pt": "Sinto muito por isso."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Can someone fix it today?",
        "pt": "Alguém pode consertar hoje?"
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "Yes, as soon as possible.",
        "pt": "Sim, o quanto antes."
      }
    ],
    "tip": {
      "title": "“Doesn't” é o “não” dele/dela/coisa",
      "body": "“It doesn't work” = não funciona. Sem o “doesn't”, você diz que funciona — o oposto do problema."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Qual é o problema no quarto?",
        "options": [
          "Falta cobertor",
          "O quarto é frio",
          "O chuveiro não funciona",
          "A TV não liga"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "The shower ___ work.",
        "options": [
          "doesn't",
          "can't",
          "isn't",
          "don't"
        ],
        "answerIndex": 0,
        "pt": "O chuveiro não funciona."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “O chuveiro não funciona.”",
        "words": [
          "shower",
          "work",
          "doesn't",
          "The",
          "not",
          "don't"
        ],
        "answerEn": "The shower doesn't work",
        "alternatives": [
          "The shower doesn't work",
          "The shower does not work"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Can someone fix it?",
        "alternatives": [
          "Can someone fix it?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "The shower doesn't work.",
        "pt": "O chuveiro não funciona.",
        "alternatives": [
          "The shower doesn't work.",
          "The shower does not work.",
          "the shower does not work"
        ]
      }
    ],
    "production": {
      "promptPt": "Ligue para a recepção: diga que a TV não funciona e peça conserto o quanto antes. (TV = TV)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse que a TV não funciona, com negação",
          "anyOf": [
            "tv doesnt work",
            "tv does not work",
            "doesnt work",
            "does not work"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu urgência ou conserto",
          "anyOf": [
            "as soon as possible",
            "can someone fix it",
            "fix it"
          ]
        }
      ],
      "exampleEn": "The TV doesn't work. Can someone fix it as soon as possible?"
    }
  },
  {
    "id": "adults-15",
    "title": "Trocando uma compra",
    "track": "adults",
    "level": "A1",
    "stage": 4,
    "order": 15,
    "theme": "Compras",
    "chunks": [
      {
        "id": "a15-a",
        "text": "I bought this yesterday",
        "pt": "Comprei isto ontem",
        "reappearsIn": [
          "adults-17",
          "adults-19"
        ]
      },
      {
        "id": "a15-b",
        "text": "It doesn't fit",
        "pt": "Não serve / não coube",
        "reappearsIn": [
          "adults-17",
          "adults-19"
        ]
      },
      {
        "id": "a15-c",
        "text": "Can I get a refund?",
        "pt": "Posso receber o dinheiro de volta?",
        "reappearsIn": [
          "adults-17",
          "adults-19"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hi. I bought this shirt yesterday.",
        "pt": "Oi. Comprei esta camiseta ontem."
      },
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "Is there a problem?",
        "pt": "Há algum problema?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "It doesn't fit. Do you have a smaller size?",
        "pt": "Não serve. Você tem um tamanho menor?"
      },
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "We have a smaller size.",
        "pt": "Temos um tamanho menor."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. Or can I get a refund?",
        "pt": "Obrigado. Ou posso receber o dinheiro de volta?"
      },
      {
        "speaker": "b",
        "name": "Vendedora",
        "en": "Of course. With the receipt, please.",
        "pt": "Claro. Com o recibo, por favor."
      }
    ],
    "tip": {
      "title": "“Refund” é dinheiro de volta",
      "body": "Trocar por outro tamanho é “exchange”. “Refund” é quando a loja devolve o dinheiro — leve o recibo (“receipt”)."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Por que a pessoa quer trocar a camiseta?",
        "options": [
          "A cor é feia",
          "Não serve",
          "Comprou duas",
          "Está rasgada"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "It ___ fit. It's too big.",
        "options": [
          "don't",
          "isn't",
          "aren't",
          "doesn't"
        ],
        "answerIndex": 3,
        "pt": "Não serve. Está grande demais."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Comprei isto ontem.”",
        "words": [
          "buy",
          "bought",
          "yesterday",
          "this",
          "I",
          "the"
        ],
        "answerEn": "I bought this yesterday",
        "alternatives": [
          "I bought this yesterday"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Can I get a refund?",
        "alternatives": [
          "Can I get a refund?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "It doesn't fit.",
        "pt": "Não serve.",
        "alternatives": [
          "It doesn't fit.",
          "It does not fit.",
          "it does not fit"
        ]
      }
    ],
    "production": {
      "promptPt": "Na loja: diga que comprou os sapatos ontem e que não servem. (sapatos = shoes)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse quando comprou",
          "anyOf": [
            "i bought",
            "bought yesterday",
            "bought this"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que não serve, com negação",
          "anyOf": [
            "doesnt fit",
            "does not fit",
            "dont fit",
            "do not fit"
          ]
        }
      ],
      "exampleEn": "I bought these shoes yesterday. They don't fit."
    }
  },
  {
    "id": "adults-16",
    "title": "Alergia no restaurante",
    "track": "adults",
    "level": "A1",
    "stage": 4,
    "order": 16,
    "theme": "Restaurante",
    "chunks": [
      {
        "id": "a16-a",
        "text": "I'm allergic to...",
        "pt": "Sou alérgico a...",
        "reappearsIn": [
          "adults-18",
          "adults-20"
        ]
      },
      {
        "id": "a16-b",
        "text": "Without cheese, please",
        "pt": "Sem queijo, por favor",
        "reappearsIn": [
          "adults-18",
          "adults-20"
        ]
      },
      {
        "id": "a16-c",
        "text": "Is there milk in this?",
        "pt": "Tem leite nisto?",
        "reappearsIn": [
          "adults-18",
          "adults-20"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'd like a salad, please.",
        "pt": "Eu queria uma salada, por favor."
      },
      {
        "speaker": "b",
        "name": "Garçom",
        "en": "With cheese?",
        "pt": "Com queijo?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Without cheese, please. I'm allergic to milk.",
        "pt": "Sem queijo, por favor. Sou alérgico a leite."
      },
      {
        "speaker": "b",
        "name": "Garçom",
        "en": "Of course. No cheese, no milk.",
        "pt": "Claro. Sem queijo, sem leite."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Is there milk in this sauce?",
        "pt": "Tem leite neste molho?"
      },
      {
        "speaker": "b",
        "name": "Garçom",
        "en": "No, it's just tomato.",
        "pt": "Não, é só tomate."
      }
    ],
    "tip": {
      "title": "“Without” é o “sem” que protege",
      "body": "“Without cheese, please” evita o ingrediente. Em alergia, repita: “No cheese, no milk”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "A que a pessoa é alérgica?",
        "options": [
          "A queijo",
          "A tomate",
          "A salada",
          "A leite"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "I'm allergic ___ milk.",
        "options": [
          "for",
          "to",
          "of",
          "with"
        ],
        "answerIndex": 1,
        "pt": "Sou alérgico a leite."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Sem queijo, por favor.”",
        "words": [
          "no have",
          "cheese",
          "please",
          "with",
          "Without"
        ],
        "answerEn": "Without cheese please",
        "alternatives": [
          "Without cheese please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Is there milk in this?",
        "alternatives": [
          "Is there milk in this?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I'm allergic to milk.",
        "pt": "Sou alérgico a leite.",
        "alternatives": [
          "I'm allergic to milk.",
          "I am allergic to milk.",
          "i am allergic to milk"
        ]
      }
    ],
    "production": {
      "promptPt": "Peça um sanduíche sem tomate e avise que é alérgico a amendoim. (amendoim = peanuts)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu sem tomate",
          "anyOf": [
            "without tomato",
            "no tomato"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Avisou da alergia",
          "anyOf": [
            "allergic to peanuts",
            "im allergic",
            "i am allergic"
          ]
        }
      ],
      "exampleEn": "I'd like a sandwich without tomato. I'm allergic to peanuts."
    }
  },
  {
    "id": "adults-17",
    "title": "Entrevista simples",
    "track": "adults",
    "level": "A1",
    "stage": 5,
    "order": 17,
    "theme": "Trabalho",
    "chunks": [
      {
        "id": "a17-a",
        "text": "I have experience with...",
        "pt": "Tenho experiência com...",
        "reappearsIn": [
          "adults-19",
          "revisao"
        ]
      },
      {
        "id": "a17-b",
        "text": "I can start on Monday",
        "pt": "Posso começar na segunda-feira",
        "reappearsIn": [
          "adults-19",
          "revisao"
        ]
      },
      {
        "id": "a17-c",
        "text": "What are the hours?",
        "pt": "Quais são os horários?",
        "reappearsIn": [
          "adults-19",
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Gerente",
        "en": "Tell me about your work.",
        "pt": "Fale do seu trabalho."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'm from Brazil. I have experience with customers.",
        "pt": "Sou do Brasil. Tenho experiência com clientes."
      },
      {
        "speaker": "b",
        "name": "Gerente",
        "en": "Good. When can you start?",
        "pt": "Ótimo. Quando você pode começar?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I can start on Monday.",
        "pt": "Posso começar na segunda-feira."
      },
      {
        "speaker": "b",
        "name": "Gerente",
        "en": "Perfect. Any questions?",
        "pt": "Perfeito. Alguma pergunta?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Yes. What are the hours?",
        "pt": "Sim. Quais são os horários?"
      }
    ],
    "tip": {
      "title": "Dia da semana pede “on”",
      "body": "“On Monday”, “on Friday”. Hora pede “at”: “at nine”. Mês, sozinho, pede “in”: “in June”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quando a pessoa pode começar?",
        "options": [
          "Na próxima semana",
          "Na segunda-feira",
          "Hoje",
          "Amanhã"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "I can start ___ Monday.",
        "options": [
          "at",
          "to",
          "in",
          "on"
        ],
        "answerIndex": 3,
        "pt": "Posso começar na segunda-feira."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Posso começar na segunda-feira.”",
        "words": [
          "can",
          "on",
          "Monday",
          "start",
          "I",
          "the",
          "in"
        ],
        "answerEn": "I can start on Monday",
        "alternatives": [
          "I can start on Monday"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "What are the hours?",
        "alternatives": [
          "What are the hours?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I have experience with customers.",
        "pt": "Tenho experiência com clientes.",
        "alternatives": [
          "I have experience with customers."
        ]
      }
    ],
    "production": {
      "promptPt": "Na entrevista: diga que tem experiência com vendas e pode começar na sexta. (vendas = sales, sexta = Friday)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Falou da experiência",
          "anyOf": [
            "experience with sales",
            "i have experience"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse quando pode começar",
          "anyOf": [
            "start on friday",
            "can start"
          ]
        }
      ],
      "exampleEn": "I have experience with sales. I can start on Friday."
    }
  },
  {
    "id": "adults-18",
    "title": "Trocando dinheiro",
    "track": "adults",
    "level": "A1",
    "stage": 5,
    "order": 18,
    "theme": "Dinheiro",
    "chunks": [
      {
        "id": "a18-a",
        "text": "What's the exchange rate?",
        "pt": "Qual é a cotação?",
        "reappearsIn": [
          "adults-20",
          "revisao"
        ]
      },
      {
        "id": "a18-b",
        "text": "In small bills, please",
        "pt": "Em notas pequenas, por favor",
        "reappearsIn": [
          "adults-20",
          "revisao"
        ]
      },
      {
        "id": "a18-c",
        "text": "Where is an ATM?",
        "pt": "Onde tem um caixa eletrônico?",
        "reappearsIn": [
          "adults-20",
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Hi. I'd like to exchange money.",
        "pt": "Oi. Eu queria trocar dinheiro."
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Of course. How much?",
        "pt": "Claro. Quanto?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "One hundred dollars. What's the exchange rate?",
        "pt": "Cem dólares. Qual é a cotação?"
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Five reais for one dollar.",
        "pt": "Cinco reais por um dólar."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Okay. In small bills, please.",
        "pt": "Certo. Em notas pequenas, por favor."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "And where is an ATM?",
        "pt": "E onde tem um caixa eletrônico?"
      }
    ],
    "tip": {
      "title": "“An” antes de som de vogal",
      "body": "“An ATM”, “an orange”, “an hour”. Antes de consoante, “a”: “a bank”, “a dollar”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quanto a pessoa quer trocar?",
        "options": [
          "Cem dólares",
          "Cinquenta dólares",
          "Dez dólares",
          "Cinco reais"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "Where is ___ ATM?",
        "options": [
          "the one",
          "one",
          "an",
          "a"
        ],
        "answerIndex": 2,
        "pt": "Onde tem um caixa eletrônico?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Em notas pequenas, por favor.”",
        "words": [
          "small",
          "please",
          "big",
          "bills",
          "money",
          "In"
        ],
        "answerEn": "In small bills please",
        "alternatives": [
          "In small bills please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "What's the exchange rate?",
        "alternatives": [
          "What's the exchange rate?",
          "What is the exchange rate?",
          "what is the exchange rate"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "In small bills, please.",
        "pt": "Em notas pequenas, por favor.",
        "alternatives": [
          "In small bills, please.",
          "In small bills.",
          "small bills please"
        ]
      }
    ],
    "production": {
      "promptPt": "No câmbio: pergunte a cotação e peça notas pequenas.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou a cotação",
          "anyOf": [
            "exchange rate",
            "whats the exchange",
            "what is the exchange"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu notas pequenas",
          "anyOf": [
            "small bills"
          ]
        }
      ],
      "exampleEn": "What's the exchange rate? In small bills, please."
    }
  },
  {
    "id": "adults-19",
    "title": "Pedindo ajuda",
    "track": "adults",
    "level": "A1",
    "stage": 5,
    "order": 19,
    "theme": "Emergência",
    "chunks": [
      {
        "id": "a19-a",
        "text": "I need help",
        "pt": "Preciso de ajuda",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "a19-b",
        "text": "I don't feel well",
        "pt": "Não estou me sentindo bem",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "a19-c",
        "text": "Call an ambulance",
        "pt": "Chame uma ambulância",
        "reappearsIn": [
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "Excuse me. I need help.",
        "pt": "Com licença. Preciso de ajuda."
      },
      {
        "speaker": "b",
        "name": "Moradora",
        "en": "What's wrong?",
        "pt": "O que houve?"
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I don't feel well. I'm dizzy.",
        "pt": "Não estou me sentindo bem. Estou tonto."
      },
      {
        "speaker": "b",
        "name": "Moradora",
        "en": "Sit here. I'll call an ambulance.",
        "pt": "Sente aqui. Vou chamar uma ambulância."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "Thank you. My name is Carlos.",
        "pt": "Obrigado. Meu nome é Carlos."
      },
      {
        "speaker": "b",
        "name": "Moradora",
        "en": "Help is coming, Carlos.",
        "pt": "A ajuda está vindo, Carlos."
      }
    ],
    "tip": {
      "title": "“I don't feel well” salva o dia",
      "body": "É a frase para mal-estar em qualquer lugar. O “don't” é a negação — sem ele, você diz que está bem."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Como a pessoa está se sentindo?",
        "options": [
          "Com fome",
          "Com sono",
          "Tonta e mal",
          "Com frio"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "I ___ feel well.",
        "options": [
          "doesn't",
          "don't",
          "am not",
          "isn't"
        ],
        "answerIndex": 1,
        "pt": "Não estou me sentindo bem."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Preciso de ajuda.”",
        "words": [
          "need",
          "a",
          "help",
          "I",
          "have"
        ],
        "answerEn": "I need help",
        "alternatives": [
          "I need help"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I don't feel well.",
        "alternatives": [
          "I don't feel well.",
          "I do not feel well.",
          "i do not feel well"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I need help.",
        "pt": "Preciso de ajuda.",
        "alternatives": [
          "I need help."
        ]
      }
    ],
    "production": {
      "promptPt": "Você passou mal na rua: peça ajuda e diga que não está se sentindo bem.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu ajuda",
          "anyOf": [
            "i need help",
            "need help",
            "help me"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que está mal, com negação",
          "anyOf": [
            "dont feel well",
            "do not feel well",
            "not feel well"
          ]
        }
      ],
      "exampleEn": "I need help. I don't feel well."
    }
  },
  {
    "id": "adults-20",
    "title": "Último dia da viagem",
    "track": "adults",
    "level": "A1",
    "stage": 5,
    "order": 20,
    "theme": "Compras",
    "chunks": [
      {
        "id": "a20-a",
        "text": "Can you give me a discount?",
        "pt": "Você pode me dar um desconto?",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "a20-b",
        "text": "That's too expensive",
        "pt": "Está caro demais",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "a20-c",
        "text": "I'll think about it",
        "pt": "Vou pensar",
        "reappearsIn": [
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'm looking for a gift. How much is this bag?",
        "pt": "Estou procurando um presente. Quanto custa esta bolsa?"
      },
      {
        "speaker": "b",
        "name": "Vendedor",
        "en": "This bag is beautiful.",
        "pt": "Esta bolsa é linda."
      },
      {
        "speaker": "b",
        "name": "Vendedor",
        "en": "Eighty dollars.",
        "pt": "Oitenta dólares."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "That's too expensive. Can you give me a discount?",
        "pt": "Está caro demais. Você pode me dar um desconto?"
      },
      {
        "speaker": "b",
        "name": "Vendedor",
        "en": "Sixty dollars, today only.",
        "pt": "Sessenta dólares, só hoje."
      },
      {
        "speaker": "a",
        "name": "Você",
        "en": "I'll think about it. Thank you!",
        "pt": "Vou pensar. Obrigado!"
      }
    ],
    "tip": {
      "title": "Preço se ouve em número falado",
      "body": "“Eighty dollars” é 80 — e “eighty” soa quase igual a “eighteen” (18). Na dúvida, peça para escrever."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quanto ficou a bolsa com desconto?",
        "options": [
          "Dezoito dólares",
          "Oitenta dólares",
          "Cem dólares",
          "Sessenta dólares"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "That's ___ expensive.",
        "options": [
          "too",
          "very much",
          "many",
          "more"
        ],
        "answerIndex": 0,
        "pt": "Está caro demais."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Está caro demais.”",
        "words": [
          "very",
          "too",
          "much",
          "expensive",
          "That's"
        ],
        "answerEn": "That's too expensive",
        "alternatives": [
          "That's too expensive",
          "That is too expensive"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Can you give me a discount?",
        "alternatives": [
          "Can you give me a discount?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I'll think about it.",
        "pt": "Vou pensar.",
        "alternatives": [
          "I'll think about it.",
          "I will think about it.",
          "i will think about it"
        ]
      }
    ],
    "production": {
      "promptPt": "Achou caro: diga que está caro demais e peça um desconto.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse que está caro",
          "anyOf": [
            "too expensive",
            "thats too expensive"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu desconto",
          "anyOf": [
            "discount",
            "give me a discount"
          ]
        }
      ],
      "exampleEn": "That's too expensive. Can you give me a discount?"
    }
  }
];
