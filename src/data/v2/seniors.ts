import type { LessonV2 } from '../../types';

// Duo Learn v2.0 — trilha 60+, nível A1, 20 lições (etapas 1–5).
// Micro-história por lição; 3 chunks novos com reaparição programada
// (reappearsIn: +2 e +4 lições; "revisao" nas últimas). Produção avaliada
// no aparelho por checklist (anyOf em minúsculas, sem pontuação).
export const lessons: LessonV2[] = [
  {
    "id": "seniors-01",
    "title": "Na farmácia",
    "track": "seniors",
    "level": "A1",
    "stage": 1,
    "order": 1,
    "theme": "Farmácia",
    "chunks": [
      {
        "id": "s01-a",
        "text": "I need my medicine",
        "pt": "Preciso do meu remédio",
        "reappearsIn": [
          "seniors-03",
          "seniors-05"
        ]
      },
      {
        "id": "s01-b",
        "text": "Can you help me?",
        "pt": "Você pode me ajudar?",
        "reappearsIn": [
          "seniors-03",
          "seniors-05"
        ]
      },
      {
        "id": "s01-c",
        "text": "Twice a day",
        "pt": "Duas vezes ao dia",
        "reappearsIn": [
          "seniors-03",
          "seniors-05"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Hello. I need my medicine, please.",
        "pt": "Olá. Preciso do meu remédio, por favor."
      },
      {
        "speaker": "b",
        "name": "Farmacêutico",
        "en": "Of course. One moment.",
        "pt": "Claro. Um momento."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Can you help me? I can't read this.",
        "pt": "Você pode me ajudar? Não consigo ler isto."
      },
      {
        "speaker": "b",
        "name": "Farmacêutico",
        "en": "Take it twice a day.",
        "pt": "Tome duas vezes ao dia."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you very much.",
        "pt": "Muito obrigada."
      }
    ],
    "tip": {
      "title": "“Twice a day” é duas vezes ao dia",
      "body": "“Two times” até entendem, mas na farmácia o jeito certo é “twice a day”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quantas vezes ao dia a dona Rosa deve tomar o remédio?",
        "options": [
          "Três vezes",
          "Só à noite",
          "Duas vezes",
          "Uma vez"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "Take it ___ a day.",
        "options": [
          "double",
          "second",
          "twice",
          "two"
        ],
        "answerIndex": 2,
        "pt": "Tome duas vezes ao dia."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Preciso do meu remédio.”",
        "words": [
          "need",
          "the",
          "medicine",
          "have",
          "my",
          "I"
        ],
        "answerEn": "I need my medicine",
        "alternatives": [
          "I need my medicine"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Can you help me?",
        "alternatives": [
          "Can you help me?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I can't read this.",
        "pt": "Não consigo ler isto.",
        "alternatives": [
          "I can't read this.",
          "I cannot read this.",
          "i cannot read this",
          "i can not read this"
        ]
      }
    ],
    "production": {
      "promptPt": "Na farmácia: peça o seu remédio e peça ajuda, com calma.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu o remédio",
          "anyOf": [
            "i need my medicine",
            "need my medicine",
            "my medicine please"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu ajuda",
          "anyOf": [
            "can you help me",
            "help me please"
          ]
        }
      ],
      "exampleEn": "Hello. I need my medicine, please. Can you help me?"
    }
  },
  {
    "id": "seniors-02",
    "title": "Conhecendo a vizinha",
    "track": "seniors",
    "level": "A1",
    "stage": 1,
    "order": 2,
    "theme": "Família e amigos",
    "chunks": [
      {
        "id": "s02-a",
        "text": "My name is...",
        "pt": "Meu nome é...",
        "reappearsIn": [
          "seniors-04",
          "seniors-06"
        ]
      },
      {
        "id": "s02-b",
        "text": "This is my daughter",
        "pt": "Esta é minha filha",
        "reappearsIn": [
          "seniors-04",
          "seniors-06"
        ]
      },
      {
        "id": "s02-c",
        "text": "Nice to meet you",
        "pt": "Prazer em conhecer você",
        "reappearsIn": [
          "seniors-04",
          "seniors-06"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Hello! I'm Mary.",
        "pt": "Olá! Sou a Mary."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "My name is Rosa. Nice to meet you.",
        "pt": "Meu nome é Rosa. Prazer em conhecer você."
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Nice to meet you too, Rosa.",
        "pt": "O prazer é meu também, Rosa."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "This is my daughter, Ana.",
        "pt": "Esta é minha filha, Ana."
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Hello, Ana. Welcome!",
        "pt": "Olá, Ana. Bem-vinda!"
      }
    ],
    "tip": {
      "title": "Apresentar é “this is”",
      "body": "“This is my daughter” — para apresentar alguém ao lado, comece com “this is”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quem a dona Rosa apresentou?",
        "options": [
          "A vizinha",
          "O farmacêutico",
          "A Mary",
          "A filha, Ana"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "This ___ my daughter.",
        "options": [
          "is",
          "has",
          "are",
          "am"
        ],
        "answerIndex": 0,
        "pt": "Esta é minha filha."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Esta é minha filha.”",
        "words": [
          "is",
          "daughter",
          "the",
          "my",
          "she",
          "This"
        ],
        "answerEn": "This is my daughter",
        "alternatives": [
          "This is my daughter"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Nice to meet you.",
        "alternatives": [
          "Nice to meet you."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "My name is Rosa.",
        "pt": "Meu nome é Rosa.",
        "alternatives": [
          "My name is Rosa."
        ]
      }
    ],
    "production": {
      "promptPt": "Apresente-se: diga seu nome e apresente seu filho. (filho = son)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse o nome",
          "anyOf": [
            "my name is"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Apresentou o filho",
          "anyOf": [
            "this is my son",
            "my son"
          ]
        }
      ],
      "exampleEn": "My name is Rosa. This is my son."
    }
  },
  {
    "id": "seniors-03",
    "title": "Chamada de vídeo",
    "track": "seniors",
    "level": "A1",
    "stage": 1,
    "order": 3,
    "theme": "Família",
    "chunks": [
      {
        "id": "s03-a",
        "text": "Can you hear me?",
        "pt": "Você está me ouvindo?",
        "reappearsIn": [
          "seniors-05",
          "seniors-07"
        ]
      },
      {
        "id": "s03-b",
        "text": "I can see you now",
        "pt": "Agora estou vendo você",
        "reappearsIn": [
          "seniors-05",
          "seniors-07"
        ]
      },
      {
        "id": "s03-c",
        "text": "Talk to you soon",
        "pt": "Falo com você logo",
        "reappearsIn": [
          "seniors-05",
          "seniors-07"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Hello, Ana. Can you hear me?",
        "pt": "Olá, Ana. Você está me ouvindo?"
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Yes, Mom. I can hear you.",
        "pt": "Sim, mãe. Estou ouvindo você."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I can see you now. You look well.",
        "pt": "Agora estou vendo você. Você parece bem."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "You too, Mom. How is your knee?",
        "pt": "Você também, mãe. Como está seu joelho?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Better, thank you. Talk to you soon.",
        "pt": "Melhor, obrigada. Falo com você logo."
      }
    ],
    "tip": {
      "title": "Ouvir é “hear”, escutar é “listen”",
      "body": "Na chamada, pergunte “Can you hear me?” — é o “está me ouvindo?” do telefone."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Como está o joelho da dona Rosa?",
        "options": [
          "Pior",
          "Melhor",
          "Igual",
          "Ela não falou"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "Can you ___ me?",
        "options": [
          "listen",
          "see you",
          "hear",
          "look"
        ],
        "answerIndex": 2,
        "pt": "Você está me ouvindo?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Você está me ouvindo?”",
        "words": [
          "you",
          "me",
          "hear",
          "listen",
          "Can",
          "to"
        ],
        "answerEn": "Can you hear me",
        "alternatives": [
          "Can you hear me"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I can see you now.",
        "alternatives": [
          "I can see you now."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Can you hear me?",
        "pt": "Você está me ouvindo?",
        "alternatives": [
          "Can you hear me?"
        ]
      }
    ],
    "production": {
      "promptPt": "Na chamada com sua filha: pergunte se ela está ouvindo e despeça-se com carinho.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou se está ouvindo",
          "anyOf": [
            "can you hear me"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Despediu-se",
          "anyOf": [
            "talk to you soon",
            "see you soon",
            "goodbye"
          ]
        }
      ],
      "exampleEn": "Can you hear me? Talk to you soon."
    }
  },
  {
    "id": "seniors-04",
    "title": "No mercado, com calma",
    "track": "seniors",
    "level": "A1",
    "stage": 1,
    "order": 4,
    "theme": "Mercado",
    "chunks": [
      {
        "id": "s04-a",
        "text": "Where is the rice?",
        "pt": "Onde fica o arroz?",
        "reappearsIn": [
          "seniors-06",
          "seniors-08"
        ]
      },
      {
        "id": "s04-b",
        "text": "A small bag, please",
        "pt": "Um pacote pequeno, por favor",
        "reappearsIn": [
          "seniors-06",
          "seniors-08"
        ]
      },
      {
        "id": "s04-c",
        "text": "Thank you for your help",
        "pt": "Obrigada pela ajuda",
        "reappearsIn": [
          "seniors-06",
          "seniors-08"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Excuse me. Can you help me?",
        "pt": "Com licença. Você pode me ajudar?"
      },
      {
        "speaker": "b",
        "name": "Funcionário",
        "en": "Of course, ma'am.",
        "pt": "Claro, senhora."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Where is the rice?",
        "pt": "Onde fica o arroz?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "A small bag, please. Just for me.",
        "pt": "Um pacote pequeno, por favor. É só para mim."
      },
      {
        "speaker": "b",
        "name": "Funcionário",
        "en": "Here you are.",
        "pt": "Aqui está."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you for your help.",
        "pt": "Obrigada pela ajuda."
      }
    ],
    "tip": {
      "title": "Pedir ajuda não é vergonha",
      "body": "“Can you help me?” e “Thank you for your help” abrem portas em qualquer loja."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Que tamanho de pacote a dona Rosa pediu?",
        "options": [
          "Médio",
          "Grande",
          "Pequeno",
          "Dois pacotes"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "Where ___ the rice?",
        "options": [
          "has",
          "does",
          "are",
          "is"
        ],
        "answerIndex": 3,
        "pt": "Onde fica o arroz?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Onde fica o arroz?”",
        "words": [
          "goes",
          "is",
          "rice",
          "the",
          "Where",
          "does"
        ],
        "answerEn": "Where is the rice",
        "alternatives": [
          "Where is the rice"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Thank you for your help.",
        "alternatives": [
          "Thank you for your help."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "A small bag, please.",
        "pt": "Um pacote pequeno, por favor.",
        "alternatives": [
          "A small bag, please.",
          "A small bag.",
          "small bag please"
        ]
      }
    ],
    "production": {
      "promptPt": "No mercado: pergunte onde fica o feijão e agradeça a ajuda. (feijão = beans)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou do feijão",
          "anyOf": [
            "where is the beans",
            "where are the beans"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Agradeceu a ajuda",
          "anyOf": [
            "thank you for your help",
            "thank you"
          ]
        }
      ],
      "exampleEn": "Where are the beans? Thank you for your help."
    }
  },
  {
    "id": "seniors-05",
    "title": "Chá sem açúcar",
    "track": "seniors",
    "level": "A1",
    "stage": 2,
    "order": 5,
    "theme": "Comida",
    "chunks": [
      {
        "id": "s05-a",
        "text": "I'd like some tea",
        "pt": "Eu queria um chá",
        "reappearsIn": [
          "seniors-07",
          "seniors-09"
        ]
      },
      {
        "id": "s05-b",
        "text": "Without sugar, please",
        "pt": "Sem açúcar, por favor",
        "reappearsIn": [
          "seniors-07",
          "seniors-09"
        ]
      },
      {
        "id": "s05-c",
        "text": "It's delicious",
        "pt": "Está delicioso",
        "reappearsIn": [
          "seniors-07",
          "seniors-09"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Would you like some tea, Mom?",
        "pt": "Quer um chá, mãe?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I'd like some tea, please.",
        "pt": "Eu queria um chá, por favor."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "With sugar?",
        "pt": "Com açúcar?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Without sugar, please.",
        "pt": "Sem açúcar, por favor."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "It's delicious. Thank you for your help, dear.",
        "pt": "Está delicioso. Obrigada pela ajuda, querida."
      }
    ],
    "tip": {
      "title": "“I'd like” é o “eu queria” educado",
      "body": "Para pedir comida e bebida, “I'd like” soa gentil. “I want” soa como ordem."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Como a dona Rosa quer o chá?",
        "options": [
          "Sem açúcar",
          "Gelado",
          "Com leite",
          "Com açúcar"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "___ like some tea, please.",
        "options": [
          "I have",
          "I'd",
          "I am",
          "I do"
        ],
        "answerIndex": 1,
        "pt": "Eu queria um chá, por favor."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Sem açúcar, por favor.”",
        "words": [
          "sugar",
          "with",
          "no have",
          "please",
          "Without"
        ],
        "answerEn": "Without sugar please",
        "alternatives": [
          "Without sugar please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I'd like some tea.",
        "alternatives": [
          "I'd like some tea.",
          "I would like some tea.",
          "i would like some tea"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "It's delicious.",
        "pt": "Está delicioso.",
        "alternatives": [
          "It's delicious.",
          "It is delicious.",
          "it is delicious"
        ]
      }
    ],
    "production": {
      "promptPt": "Na casa da filha: peça um café sem açúcar. (café = coffee)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu com educação",
          "anyOf": [
            "id like",
            "i would like"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu sem açúcar",
          "anyOf": [
            "without sugar",
            "no sugar"
          ]
        }
      ],
      "exampleEn": "I'd like some coffee, without sugar, please."
    }
  },
  {
    "id": "seniors-06",
    "title": "No médico",
    "track": "seniors",
    "level": "A1",
    "stage": 2,
    "order": 6,
    "theme": "Saúde",
    "chunks": [
      {
        "id": "s06-a",
        "text": "My knee hurts",
        "pt": "Meu joelho dói",
        "reappearsIn": [
          "seniors-08",
          "seniors-10"
        ]
      },
      {
        "id": "s06-b",
        "text": "Since last week",
        "pt": "Desde a semana passada",
        "reappearsIn": [
          "seniors-08",
          "seniors-10"
        ]
      },
      {
        "id": "s06-c",
        "text": "Is it serious?",
        "pt": "É sério?",
        "reappearsIn": [
          "seniors-08",
          "seniors-10"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Médico",
        "en": "Hello, Rosa. How are you today?",
        "pt": "Olá, Rosa. Como a senhora está hoje?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "My knee hurts, doctor.",
        "pt": "Meu joelho dói, doutor."
      },
      {
        "speaker": "b",
        "name": "Médico",
        "en": "Since when?",
        "pt": "Desde quando?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Since last week. Is it serious?",
        "pt": "Desde a semana passada. É sério?"
      },
      {
        "speaker": "b",
        "name": "Médico",
        "en": "No. Rest and take your medicine.",
        "pt": "Não. Descanse e tome seu remédio."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Twice a day, right?",
        "pt": "Duas vezes ao dia, certo?"
      }
    ],
    "tip": {
      "title": "“Hurts” é “dói”",
      "body": "“My knee hurts”, “my back hurts”. A parte do corpo vem primeiro, depois o “hurts”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Desde quando o joelho dói?",
        "options": [
          "Desde a semana passada",
          "Desde ontem",
          "Desde o ano passado",
          "Desde hoje"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "My knee ___.",
        "options": [
          "ache",
          "pain",
          "hurts",
          "hurt"
        ],
        "answerIndex": 2,
        "pt": "Meu joelho dói."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Meu joelho dói.”",
        "words": [
          "knee",
          "hurts",
          "is",
          "pain",
          "My"
        ],
        "answerEn": "My knee hurts",
        "alternatives": [
          "My knee hurts"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Since last week.",
        "alternatives": [
          "Since last week."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Is it serious?",
        "pt": "É sério?",
        "alternatives": [
          "Is it serious?"
        ]
      }
    ],
    "production": {
      "promptPt": "No médico: diga que suas costas doem desde ontem. (costas = back)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Falou da dor nas costas",
          "anyOf": [
            "my back hurts",
            "back hurts"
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
      "exampleEn": "My back hurts since yesterday."
    }
  },
  {
    "id": "seniors-07",
    "title": "Missa de domingo",
    "track": "seniors",
    "level": "A1",
    "stage": 2,
    "order": 7,
    "theme": "Igreja",
    "chunks": [
      {
        "id": "s07-a",
        "text": "What time is Mass?",
        "pt": "A que horas é a Missa?",
        "reappearsIn": [
          "seniors-09",
          "seniors-11"
        ]
      },
      {
        "id": "s07-b",
        "text": "I'd like to sit here",
        "pt": "Eu queria sentar aqui",
        "reappearsIn": [
          "seniors-09",
          "seniors-11"
        ]
      },
      {
        "id": "s07-c",
        "text": "God bless you",
        "pt": "Deus abençoe você",
        "reappearsIn": [
          "seniors-09",
          "seniors-11"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Good morning. What time is Mass?",
        "pt": "Bom dia. A que horas é a Missa?"
      },
      {
        "speaker": "b",
        "name": "Recepcionista",
        "en": "At ten, ma'am.",
        "pt": "Às dez, senhora."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you. I'd like to sit here.",
        "pt": "Obrigada. Eu queria sentar aqui."
      },
      {
        "speaker": "b",
        "name": "Recepcionista",
        "en": "Of course. This seat is free.",
        "pt": "Claro. Este lugar está livre."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "God bless you. Thank you for your help.",
        "pt": "Deus abençoe você. Obrigada pela ajuda."
      }
    ],
    "tip": {
      "title": "Hora marcada é “at”",
      "body": "“At ten” (às dez). Dia da semana é “on”: “on Sunday”, no domingo."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "A que horas é a Missa?",
        "options": [
          "Às onze",
          "Ao meio-dia",
          "Às dez",
          "Às nove"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "What time ___ Mass?",
        "options": [
          "is",
          "has",
          "are",
          "does"
        ],
        "answerIndex": 0,
        "pt": "A que horas é a Missa?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “A que horas é a Missa?”",
        "words": [
          "time",
          "Mass",
          "does",
          "hour",
          "is",
          "What"
        ],
        "answerEn": "What time is Mass",
        "alternatives": [
          "What time is Mass"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I'd like to sit here.",
        "alternatives": [
          "I'd like to sit here.",
          "I would like to sit here.",
          "i would like to sit here"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "God bless you.",
        "pt": "Deus abençoe você.",
        "alternatives": [
          "God bless you."
        ]
      }
    ],
    "production": {
      "promptPt": "Na igreja: pergunte a que horas é a Missa e peça para sentar aqui.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou da Missa",
          "anyOf": [
            "what time is mass"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu para sentar",
          "anyOf": [
            "sit here",
            "id like to sit",
            "i would like to sit"
          ]
        }
      ],
      "exampleEn": "What time is Mass? I'd like to sit here."
    }
  },
  {
    "id": "seniors-08",
    "title": "Passeio no parque",
    "track": "seniors",
    "level": "A1",
    "stage": 2,
    "order": 8,
    "theme": "Passeio",
    "chunks": [
      {
        "id": "s08-a",
        "text": "Let's walk slowly",
        "pt": "Vamos andar devagar",
        "reappearsIn": [
          "seniors-10",
          "seniors-12"
        ]
      },
      {
        "id": "s08-b",
        "text": "I need to sit down",
        "pt": "Preciso me sentar",
        "reappearsIn": [
          "seniors-10",
          "seniors-12"
        ]
      },
      {
        "id": "s08-c",
        "text": "It's a beautiful day",
        "pt": "É um dia lindo",
        "reappearsIn": [
          "seniors-10",
          "seniors-12"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Ready for a walk, Mom?",
        "pt": "Pronta para um passeio, mãe?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Yes. Let's walk slowly.",
        "pt": "Sim. Vamos andar devagar."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Of course. No hurry.",
        "pt": "Claro. Sem pressa."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I need to sit down a little.",
        "pt": "Preciso me sentar um pouco."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Here is a bench. It's a beautiful day.",
        "pt": "Aqui tem um banco. É um dia lindo."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you for your help, dear.",
        "pt": "Obrigada pela ajuda, querida."
      }
    ],
    "tip": {
      "title": "“Slowly” é devagar, sem pressa",
      "body": "“Let's walk slowly” e “speak slowly, please” — devagar é um direito seu, peça sem vergonha."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a dona Rosa pediu no passeio?",
        "options": [
          "Tomar um sorvete",
          "Andar devagar e sentar um pouco",
          "Andar rápido",
          "Voltar para casa"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "Let's walk ___.",
        "options": [
          "slowest",
          "slow",
          "slower day",
          "slowly"
        ],
        "answerIndex": 3,
        "pt": "Vamos andar devagar."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Preciso me sentar.”",
        "words": [
          "need",
          "sit",
          "have",
          "chair",
          "down",
          "to",
          "I"
        ],
        "answerEn": "I need to sit down",
        "alternatives": [
          "I need to sit down"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "It's a beautiful day.",
        "alternatives": [
          "It's a beautiful day.",
          "It is a beautiful day.",
          "it is a beautiful day"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Let's walk slowly.",
        "pt": "Vamos andar devagar.",
        "alternatives": [
          "Let's walk slowly.",
          "Let us walk slowly.",
          "lets walk slowly"
        ]
      }
    ],
    "production": {
      "promptPt": "No parque com sua filha: peça para andar devagar e diga que precisa sentar.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu devagar",
          "anyOf": [
            "walk slowly",
            "slowly"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que precisa sentar",
          "anyOf": [
            "i need to sit down",
            "need to sit"
          ]
        }
      ],
      "exampleEn": "Let's walk slowly. I need to sit down."
    }
  },
  {
    "id": "seniors-09",
    "title": "Aniversário da neta",
    "track": "seniors",
    "level": "A1",
    "stage": 3,
    "order": 9,
    "theme": "Família",
    "chunks": [
      {
        "id": "s09-a",
        "text": "Happy birthday",
        "pt": "Feliz aniversário",
        "reappearsIn": [
          "seniors-11",
          "seniors-13"
        ]
      },
      {
        "id": "s09-b",
        "text": "How old are you now?",
        "pt": "Quantos anos você tem agora?",
        "reappearsIn": [
          "seniors-11",
          "seniors-13"
        ]
      },
      {
        "id": "s09-c",
        "text": "I love you very much",
        "pt": "Eu te amo muito",
        "reappearsIn": [
          "seniors-11",
          "seniors-13"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Happy birthday, my dear!",
        "pt": "Feliz aniversário, minha querida!"
      },
      {
        "speaker": "b",
        "name": "Neta",
        "en": "Thank you, Grandma!",
        "pt": "Obrigada, vovó!"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "How old are you now?",
        "pt": "Quantos anos você tem agora?"
      },
      {
        "speaker": "b",
        "name": "Neta",
        "en": "I'm twelve today.",
        "pt": "Faço doze hoje."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I love you very much.",
        "pt": "Eu te amo muito."
      }
    ],
    "tip": {
      "title": "Idade é “I am”, não “I have”",
      "body": "“I'm twelve” — idade usa o verbo “ser/estar”, diferente do português “tenho doze anos”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quantos anos a neta fez?",
        "options": [
          "Treze",
          "Dez",
          "Onze",
          "Doze"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "How old ___ you now?",
        "options": [
          "does",
          "are",
          "is",
          "have"
        ],
        "answerIndex": 1,
        "pt": "Quantos anos você tem agora?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Feliz aniversário!”",
        "words": [
          "years",
          "birthday",
          "Happy",
          "congratulations day"
        ],
        "answerEn": "Happy birthday",
        "alternatives": [
          "Happy birthday"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I love you very much.",
        "alternatives": [
          "I love you very much."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Happy birthday!",
        "pt": "Feliz aniversário!",
        "alternatives": [
          "Happy birthday!"
        ]
      }
    ],
    "production": {
      "promptPt": "Dê parabéns ao seu neto e diga que o ama muito.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Deu parabéns",
          "anyOf": [
            "happy birthday"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que ama",
          "anyOf": [
            "i love you"
          ]
        }
      ],
      "exampleEn": "Happy birthday! I love you very much."
    }
  },
  {
    "id": "seniors-10",
    "title": "Marcando a consulta",
    "track": "seniors",
    "level": "A1",
    "stage": 3,
    "order": 10,
    "theme": "Saúde",
    "chunks": [
      {
        "id": "s10-a",
        "text": "I'd like to make an appointment",
        "pt": "Eu queria marcar uma consulta",
        "reappearsIn": [
          "seniors-12",
          "seniors-14"
        ]
      },
      {
        "id": "s10-b",
        "text": "On Tuesday morning",
        "pt": "Na terça de manhã",
        "reappearsIn": [
          "seniors-12",
          "seniors-14"
        ]
      },
      {
        "id": "s10-c",
        "text": "Please speak slowly",
        "pt": "Fale devagar, por favor",
        "reappearsIn": [
          "seniors-12",
          "seniors-14"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Hello. Can you help me? I'd like to make an appointment.",
        "pt": "Olá. Você pode me ajudar? Eu queria marcar uma consulta."
      },
      {
        "speaker": "b",
        "name": "Secretária",
        "en": "Of course. What day?",
        "pt": "Claro. Que dia?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "On Tuesday morning, please.",
        "pt": "Na terça de manhã, por favor."
      },
      {
        "speaker": "b",
        "name": "Secretária",
        "en": "Tuesday at nine. Is that okay?",
        "pt": "Terça às nove. Está bem?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Yes. Please speak slowly. Thank you.",
        "pt": "Sim. Fale devagar, por favor. Obrigada."
      }
    ],
    "tip": {
      "title": "Dia é “on”, hora é “at”",
      "body": "“On Tuesday” (na terça), “at nine” (às nove). Juntando: “on Tuesday at nine”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Para quando ficou a consulta?",
        "options": [
          "Quarta à tarde",
          "Terça de manhã, às nove",
          "Sexta de manhã",
          "Segunda às nove"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "___ Tuesday morning, please.",
        "options": [
          "To",
          "At",
          "In",
          "On"
        ],
        "answerIndex": 3,
        "pt": "Na terça de manhã, por favor."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Fale devagar, por favor.”",
        "words": [
          "speak",
          "slowly",
          "talk slow",
          "slow",
          "Please"
        ],
        "answerEn": "Please speak slowly",
        "alternatives": [
          "Please speak slowly",
          "Speak slowly"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I'd like to make an appointment.",
        "alternatives": [
          "I'd like to make an appointment.",
          "I would like to make an appointment.",
          "i would like to make an appointment"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Please speak slowly.",
        "pt": "Fale devagar, por favor.",
        "alternatives": [
          "Please speak slowly.",
          "Speak slowly.",
          "speak slowly please"
        ]
      }
    ],
    "production": {
      "promptPt": "Ligue para a clínica: marque uma consulta na sexta de manhã. (sexta = Friday)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu a consulta",
          "anyOf": [
            "make an appointment",
            "appointment"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse o dia",
          "anyOf": [
            "on friday",
            "friday morning"
          ]
        }
      ],
      "exampleEn": "I'd like to make an appointment on Friday morning."
    }
  },
  {
    "id": "seniors-11",
    "title": "Óculos novos",
    "track": "seniors",
    "level": "A1",
    "stage": 3,
    "order": 11,
    "theme": "Saúde",
    "chunks": [
      {
        "id": "s11-a",
        "text": "I need new glasses",
        "pt": "Preciso de óculos novos",
        "reappearsIn": [
          "seniors-13",
          "seniors-15"
        ]
      },
      {
        "id": "s11-b",
        "text": "These are too small",
        "pt": "Estes são pequenos demais",
        "reappearsIn": [
          "seniors-13",
          "seniors-15"
        ]
      },
      {
        "id": "s11-c",
        "text": "Much better now",
        "pt": "Muito melhor agora",
        "reappearsIn": [
          "seniors-13",
          "seniors-15"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Hello. Can you help me? I need new glasses.",
        "pt": "Olá. Você pode me ajudar? Preciso de óculos novos."
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Try these, ma'am.",
        "pt": "Experimente estes, senhora."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "These are too small. I can't read this.",
        "pt": "Estes são pequenos demais. Não consigo ler isto."
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "These are bigger. How about now?",
        "pt": "Estes são maiores. E agora?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Much better now. Thank you!",
        "pt": "Muito melhor agora. Obrigada!"
      }
    ],
    "tip": {
      "title": "“Too” é “demais”",
      "body": "“Too small” (pequeno demais), “too big” (grande demais). Não confunda com “também”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Qual era o problema dos primeiros óculos?",
        "options": [
          "Eram pequenos demais",
          "Estavam quebrados",
          "Eram feios",
          "Eram caros"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "These are ___ small.",
        "options": [
          "very much",
          "more",
          "too",
          "many"
        ],
        "answerIndex": 2,
        "pt": "Estes são pequenos demais."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Preciso de óculos novos.”",
        "words": [
          "need",
          "have",
          "a",
          "glasses",
          "new",
          "I"
        ],
        "answerEn": "I need new glasses",
        "alternatives": [
          "I need new glasses"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Much better now.",
        "alternatives": [
          "Much better now."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I need new glasses.",
        "pt": "Preciso de óculos novos.",
        "alternatives": [
          "I need new glasses."
        ]
      }
    ],
    "production": {
      "promptPt": "Na ótica: diga que precisa de óculos novos e que estes são grandes demais. (grande = big)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu óculos novos",
          "anyOf": [
            "i need new glasses",
            "new glasses"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Disse que são grandes demais",
          "anyOf": [
            "too big"
          ]
        }
      ],
      "exampleEn": "I need new glasses. These are too big."
    }
  },
  {
    "id": "seniors-12",
    "title": "Preço no mercado",
    "track": "seniors",
    "level": "A1",
    "stage": 3,
    "order": 12,
    "theme": "Mercado",
    "chunks": [
      {
        "id": "s12-a",
        "text": "How much is this?",
        "pt": "Quanto custa isto?",
        "reappearsIn": [
          "seniors-14",
          "seniors-16"
        ]
      },
      {
        "id": "s12-b",
        "text": "Just a little, please",
        "pt": "Só um pouquinho, por favor",
        "reappearsIn": [
          "seniors-14",
          "seniors-16"
        ]
      },
      {
        "id": "s12-c",
        "text": "That's enough",
        "pt": "Isso é suficiente",
        "reappearsIn": [
          "seniors-14",
          "seniors-16"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "How much is this cheese?",
        "pt": "Quanto custa este queijo?"
      },
      {
        "speaker": "b",
        "name": "Feirante",
        "en": "Ten dollars, ma'am.",
        "pt": "Dez dólares, senhora."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Just a little, please. Half.",
        "pt": "Só um pouquinho, por favor. Metade."
      },
      {
        "speaker": "b",
        "name": "Feirante",
        "en": "Five dollars, then.",
        "pt": "Cinco dólares, então."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "That's enough. Thank you for your help.",
        "pt": "Isso é suficiente. Obrigada pela ajuda."
      }
    ],
    "tip": {
      "title": "“How much” para preço e quantidade",
      "body": "“How much is this?” (quanto custa) e “how much” também pergunta quantidade que não se conta."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Quanto ficou o queijo no fim?",
        "options": [
          "Quinze dólares",
          "Dez dólares",
          "Cinco dólares",
          "Dois dólares"
        ],
        "answerIndex": 2
      },
      {
        "type": "gap",
        "sentenceEn": "How ___ is this cheese?",
        "options": [
          "old",
          "much",
          "many",
          "long"
        ],
        "answerIndex": 1,
        "pt": "Quanto custa este queijo?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Quanto custa isto?”",
        "words": [
          "much",
          "this",
          "price",
          "many",
          "is",
          "How"
        ],
        "answerEn": "How much is this",
        "alternatives": [
          "How much is this"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Five dollars, then.",
        "alternatives": [
          "Five dollars, then.",
          "5 dollars, then",
          "$5, then",
          "five dollars"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "How much is this?",
        "pt": "Quanto custa isto?",
        "alternatives": [
          "How much is this?"
        ]
      }
    ],
    "production": {
      "promptPt": "Na feira: pergunte o preço das bananas e peça só um pouquinho. (bananas = bananas)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou o preço",
          "anyOf": [
            "how much"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu um pouquinho",
          "anyOf": [
            "just a little",
            "a little"
          ]
        }
      ],
      "exampleEn": "How much are the bananas? Just a little, please."
    }
  },
  {
    "id": "seniors-13",
    "title": "Almoço em família",
    "track": "seniors",
    "level": "A1",
    "stage": 4,
    "order": 13,
    "theme": "Família",
    "chunks": [
      {
        "id": "s13-a",
        "text": "Come in, please",
        "pt": "Entre, por favor",
        "reappearsIn": [
          "seniors-15",
          "seniors-17"
        ]
      },
      {
        "id": "s13-b",
        "text": "Would you like some coffee?",
        "pt": "Você quer um café?",
        "reappearsIn": [
          "seniors-15",
          "seniors-17"
        ]
      },
      {
        "id": "s13-c",
        "text": "Sit here with me",
        "pt": "Sente aqui comigo",
        "reappearsIn": [
          "seniors-15",
          "seniors-17"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Come in, please! Welcome.",
        "pt": "Entre, por favor! Bem-vinda."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Thank you, Mom. It smells good.",
        "pt": "Obrigada, mãe. Está cheirando bem."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Sit here with me.",
        "pt": "Sente aqui comigo."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "The food is delicious.",
        "pt": "A comida está deliciosa."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Would you like some coffee?",
        "pt": "Você quer um café?"
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "I'd like some tea, please.",
        "pt": "Eu queria um chá, por favor."
      }
    ],
    "tip": {
      "title": "Oferecer é “would you like”",
      "body": "“Would you like some coffee?” é o jeito gentil de oferecer. Responda “Yes, please” ou “No, thank you”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a dona Rosa ofereceu no fim?",
        "options": [
          "Um chá",
          "Um suco",
          "Um bolo",
          "Um café"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "Would you like ___ coffee?",
        "options": [
          "some",
          "many",
          "a lot",
          "one coffees"
        ],
        "answerIndex": 0,
        "pt": "Você quer um café?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Entre, por favor.”",
        "words": [
          "to",
          "in",
          "enter",
          "please",
          "Come"
        ],
        "answerEn": "Come in please",
        "alternatives": [
          "Come in please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Sit here with me.",
        "alternatives": [
          "Sit here with me."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Would you like some coffee?",
        "pt": "Você quer um café?",
        "alternatives": [
          "Would you like some coffee?"
        ]
      }
    ],
    "production": {
      "promptPt": "Receba sua filha: convide para entrar e ofereça um chá. (chá = tea)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Convidou para entrar",
          "anyOf": [
            "come in"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Ofereceu chá",
          "anyOf": [
            "would you like some tea",
            "some tea"
          ]
        }
      ],
      "exampleEn": "Come in, please! Would you like some tea?"
    }
  },
  {
    "id": "seniors-14",
    "title": "Passando mal",
    "track": "seniors",
    "level": "A1",
    "stage": 4,
    "order": 14,
    "theme": "Emergência",
    "chunks": [
      {
        "id": "s14-a",
        "text": "I don't feel well",
        "pt": "Não estou me sentindo bem",
        "reappearsIn": [
          "seniors-16",
          "seniors-18"
        ]
      },
      {
        "id": "s14-b",
        "text": "Please call my daughter",
        "pt": "Ligue para minha filha, por favor",
        "reappearsIn": [
          "seniors-16",
          "seniors-18"
        ]
      },
      {
        "id": "s14-c",
        "text": "I need to lie down",
        "pt": "Preciso me deitar",
        "reappearsIn": [
          "seniors-16",
          "seniors-18"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Excuse me. Can you help me? I don't feel well.",
        "pt": "Com licença. Você pode me ajudar? Não estou me sentindo bem."
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Sit here, Rosa. What do you need?",
        "pt": "Sente aqui, Rosa. Do que a senhora precisa?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I need to lie down.",
        "pt": "Preciso me deitar."
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Of course. Rest here.",
        "pt": "Claro. Descanse aqui."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Please call my daughter.",
        "pt": "Ligue para minha filha, por favor."
      }
    ],
    "tip": {
      "title": "“Don't” é o “não” que protege",
      "body": "“I don't feel well” avisa que você está mal. Sem o “don't”, a frase diz o contrário."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a dona Rosa pediu à vizinha?",
        "options": [
          "Um copo de água",
          "Chamar um táxi",
          "Ligar para a filha",
          "Comprar remédio"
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
        "promptPt": "Monte: “Ligue para minha filha, por favor.”",
        "words": [
          "call",
          "daughter",
          "my",
          "Please",
          "phone for",
          "to"
        ],
        "answerEn": "Please call my daughter",
        "alternatives": [
          "Please call my daughter",
          "Call my daughter"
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
        "phraseEn": "I need to lie down.",
        "pt": "Preciso me deitar.",
        "alternatives": [
          "I need to lie down."
        ]
      }
    ],
    "production": {
      "promptPt": "Você passou mal: diga que não está se sentindo bem e peça para ligarem para seu filho. (filho = son)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse que está mal, com negação",
          "anyOf": [
            "dont feel well",
            "do not feel well",
            "not feel well"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu para ligar para o filho",
          "anyOf": [
            "call my son"
          ]
        }
      ],
      "exampleEn": "I don't feel well. Please call my son."
    }
  },
  {
    "id": "seniors-15",
    "title": "Ônibus para a igreja",
    "track": "seniors",
    "level": "A1",
    "stage": 4,
    "order": 15,
    "theme": "Transporte",
    "chunks": [
      {
        "id": "s15-a",
        "text": "Is this seat free?",
        "pt": "Este lugar está livre?",
        "reappearsIn": [
          "seniors-17",
          "seniors-19"
        ]
      },
      {
        "id": "s15-b",
        "text": "Please stop here",
        "pt": "Pare aqui, por favor",
        "reappearsIn": [
          "seniors-17",
          "seniors-19"
        ]
      },
      {
        "id": "s15-c",
        "text": "Where do I get off?",
        "pt": "Onde eu desço?",
        "reappearsIn": [
          "seniors-17",
          "seniors-19"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Good morning. Is this seat free?",
        "pt": "Bom dia. Este lugar está livre?"
      },
      {
        "speaker": "b",
        "name": "Passageiro",
        "en": "Yes, ma'am. Please, sit down.",
        "pt": "Sim, senhora. Por favor, sente-se."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you. Where do I get off for the church?",
        "pt": "Obrigada. Onde eu desço para a igreja?"
      },
      {
        "speaker": "b",
        "name": "Passageiro",
        "en": "At the next stop.",
        "pt": "No próximo ponto."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Please stop here. Thank you for your help.",
        "pt": "Pare aqui, por favor. Obrigada pela ajuda."
      }
    ],
    "tip": {
      "title": "Descer do ônibus é “get off”",
      "body": "“Where do I get off?” (onde desço) e “get on” é subir. Par de frases de transporte."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Onde a dona Rosa deve descer?",
        "options": [
          "No próximo ponto",
          "Na farmácia",
          "Na igreja",
          "No mercado"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "Where do I ___ off?",
        "options": [
          "go",
          "come",
          "take",
          "get"
        ],
        "answerIndex": 3,
        "pt": "Onde eu desço?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Este lugar está livre?”",
        "words": [
          "does",
          "this",
          "free",
          "seat",
          "Is",
          "empty place"
        ],
        "answerEn": "Is this seat free",
        "alternatives": [
          "Is this seat free"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Please stop here.",
        "alternatives": [
          "Please stop here.",
          "Stop here.",
          "stop here please"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Is this seat free?",
        "pt": "Este lugar está livre?",
        "alternatives": [
          "Is this seat free?"
        ]
      }
    ],
    "production": {
      "promptPt": "No ônibus: pergunte se este lugar está livre e onde você desce para o mercado. (mercado = market)",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou do lugar",
          "anyOf": [
            "is this seat free",
            "seat free"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Perguntou onde desce",
          "anyOf": [
            "where do i get off",
            "get off"
          ]
        }
      ],
      "exampleEn": "Is this seat free? Where do I get off for the market?"
    }
  },
  {
    "id": "seniors-16",
    "title": "Pousada tranquila",
    "track": "seniors",
    "level": "A1",
    "stage": 4,
    "order": 16,
    "theme": "Viagem",
    "chunks": [
      {
        "id": "s16-a",
        "text": "A quiet room, please",
        "pt": "Um quarto silencioso, por favor",
        "reappearsIn": [
          "seniors-18",
          "seniors-20"
        ]
      },
      {
        "id": "s16-b",
        "text": "What time is breakfast?",
        "pt": "A que horas é o café da manhã?",
        "reappearsIn": [
          "seniors-18",
          "seniors-20"
        ]
      },
      {
        "id": "s16-c",
        "text": "I sleep early",
        "pt": "Durmo cedo",
        "reappearsIn": [
          "seniors-18",
          "seniors-20"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Hello. A quiet room, please.",
        "pt": "Olá. Um quarto silencioso, por favor."
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "Of course, ma'am. Room 102.",
        "pt": "Claro, senhora. Quarto 102."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "What time is breakfast?",
        "pt": "A que horas é o café da manhã?"
      },
      {
        "speaker": "b",
        "name": "Recepção",
        "en": "From seven to nine.",
        "pt": "Das sete às nove."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Good. I sleep early. Thank you for your help.",
        "pt": "Ótimo. Durmo cedo. Obrigada pela ajuda."
      }
    ],
    "tip": {
      "title": "Adjetivo vem antes do nome",
      "body": "“Quiet room” (quarto silencioso): a qualidade vem antes, ao contrário do português."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "A que horas termina o café da manhã?",
        "options": [
          "Às dez",
          "Às sete",
          "Às oito",
          "Às nove"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "A ___ room, please.",
        "options": [
          "silence",
          "room quiet",
          "quiet",
          "quietly"
        ],
        "answerIndex": 2,
        "pt": "Um quarto silencioso, por favor."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Um quarto silencioso, por favor.”",
        "words": [
          "the",
          "quiet",
          "silence",
          "please",
          "room",
          "A"
        ],
        "answerEn": "A quiet room please",
        "alternatives": [
          "A quiet room please"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "What time is breakfast?",
        "alternatives": [
          "What time is breakfast?"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "I sleep early.",
        "pt": "Durmo cedo.",
        "alternatives": [
          "I sleep early."
        ]
      }
    ],
    "production": {
      "promptPt": "Na pousada: peça um quarto silencioso e pergunte do café da manhã.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Pediu quarto silencioso",
          "anyOf": [
            "quiet room"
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
      "exampleEn": "A quiet room, please. What time is breakfast?"
    }
  },
  {
    "id": "seniors-17",
    "title": "No banco, sem pressa",
    "track": "seniors",
    "level": "A1",
    "stage": 5,
    "order": 17,
    "theme": "Banco",
    "chunks": [
      {
        "id": "s17-a",
        "text": "Can you write it down?",
        "pt": "Você pode escrever para mim?",
        "reappearsIn": [
          "seniors-19",
          "revisao"
        ]
      },
      {
        "id": "s17-b",
        "text": "I don't understand",
        "pt": "Não entendi / não compreendo",
        "reappearsIn": [
          "seniors-19",
          "revisao"
        ]
      },
      {
        "id": "s17-c",
        "text": "In big letters, please",
        "pt": "Em letras grandes, por favor",
        "reappearsIn": [
          "seniors-19",
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "Your new card is ready, ma'am.",
        "pt": "Seu cartão novo está pronto, senhora."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Sorry, I don't understand. Can you help me?",
        "pt": "Desculpe, não entendi. Você pode me ajudar?"
      },
      {
        "speaker": "b",
        "name": "Atendente",
        "en": "The card. For the bank machine.",
        "pt": "O cartão. Para o caixa eletrônico."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Can you write it down?",
        "pt": "Você pode escrever para mim?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "In big letters, please. Thank you.",
        "pt": "Em letras grandes, por favor. Obrigada."
      }
    ],
    "tip": {
      "title": "Não entender não é vergonha",
      "body": "“I don't understand” + “please speak slowly” resolve quase tudo, em qualquer balcão."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a dona Rosa pediu ao atendente?",
        "options": [
          "Dinheiro",
          "Escrever em letras grandes",
          "Um cartão novo",
          "Um empréstimo"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "Sorry, I ___ understand.",
        "options": [
          "don't",
          "am not",
          "doesn't",
          "isn't"
        ],
        "answerIndex": 0,
        "pt": "Desculpe, não entendi."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Você pode escrever para mim?”",
        "words": [
          "you",
          "it",
          "down",
          "write",
          "Can",
          "for me write",
          "to me"
        ],
        "answerEn": "Can you write it down",
        "alternatives": [
          "Can you write it down"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I don't understand.",
        "alternatives": [
          "I don't understand.",
          "I do not understand.",
          "i do not understand"
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "In big letters, please.",
        "pt": "Em letras grandes, por favor.",
        "alternatives": [
          "In big letters, please.",
          "In big letters.",
          "big letters please"
        ]
      }
    ],
    "production": {
      "promptPt": "Não entendeu o atendente: diga que não entendeu e peça para escrever.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Disse que não entendeu, com negação",
          "anyOf": [
            "dont understand",
            "do not understand",
            "not understand"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu para escrever",
          "anyOf": [
            "write it down",
            "can you write"
          ]
        }
      ],
      "exampleEn": "Sorry, I don't understand. Can you write it down?"
    }
  },
  {
    "id": "seniors-18",
    "title": "Dia frio",
    "track": "seniors",
    "level": "A1",
    "stage": 5,
    "order": 18,
    "theme": "Clima",
    "chunks": [
      {
        "id": "s18-a",
        "text": "It's cold today",
        "pt": "Está frio hoje",
        "reappearsIn": [
          "seniors-20",
          "revisao"
        ]
      },
      {
        "id": "s18-b",
        "text": "I need my coat",
        "pt": "Preciso do meu casaco",
        "reappearsIn": [
          "seniors-20",
          "revisao"
        ]
      },
      {
        "id": "s18-c",
        "text": "Take an umbrella",
        "pt": "Leve um guarda-chuva",
        "reappearsIn": [
          "seniors-20",
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Ready to go, Mom?",
        "pt": "Pronta para ir, mãe?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "One moment. It's cold today.",
        "pt": "Um momento. Está frio hoje."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Take your coat, then.",
        "pt": "Leve seu casaco, então."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I need my coat and my hat.",
        "pt": "Preciso do meu casaco e do meu chapéu."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "And take an umbrella. It may rain.",
        "pt": "E leve um guarda-chuva. Pode chover."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you for your help, dear.",
        "pt": "Obrigada pela ajuda, querida."
      }
    ],
    "tip": {
      "title": "Clima começa com “it's”",
      "body": "“It's cold”, “it's hot”, “it's raining”. Em inglês, o tempo sempre pede esse “it's”."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Por que levar guarda-chuva?",
        "options": [
          "Está nevando",
          "Pode chover",
          "Está ventando",
          "Está sol"
        ],
        "answerIndex": 1
      },
      {
        "type": "gap",
        "sentenceEn": "Take ___ umbrella.",
        "options": [
          "one",
          "the one",
          "a",
          "an"
        ],
        "answerIndex": 3,
        "pt": "Leve um guarda-chuva."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Está frio hoje.”",
        "words": [
          "makes",
          "cold",
          "today",
          "has",
          "It's"
        ],
        "answerEn": "It's cold today",
        "alternatives": [
          "It's cold today",
          "It is cold today"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "I need my coat.",
        "alternatives": [
          "I need my coat."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "It's cold today.",
        "pt": "Está frio hoje.",
        "alternatives": [
          "It's cold today.",
          "It is cold today.",
          "it is cold today"
        ]
      }
    ],
    "production": {
      "promptPt": "Avise sua filha que está frio e que você precisa do casaco.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Falou do frio",
          "anyOf": [
            "its cold",
            "it is cold",
            "cold today"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Falou do casaco",
          "anyOf": [
            "i need my coat",
            "need my coat"
          ]
        }
      ],
      "exampleEn": "It's cold today. I need my coat."
    }
  },
  {
    "id": "seniors-19",
    "title": "Conversa com a vizinha",
    "track": "seniors",
    "level": "A1",
    "stage": 5,
    "order": 19,
    "theme": "Amigos",
    "chunks": [
      {
        "id": "s19-a",
        "text": "How are you today?",
        "pt": "Como você está hoje?",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "s19-b",
        "text": "I'm fine, thank you",
        "pt": "Estou bem, obrigada",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "s19-c",
        "text": "See you tomorrow",
        "pt": "Até amanhã",
        "reappearsIn": [
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "Good morning, Rosa! How are you today?",
        "pt": "Bom dia, Rosa! Como a senhora está hoje?"
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "I'm fine, thank you. And you?",
        "pt": "Estou bem, obrigada. E você?"
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "I'm well. The garden is beautiful.",
        "pt": "Estou bem. O jardim está lindo."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Yes. It's a beautiful day. I love the flowers.",
        "pt": "Sim. É um dia lindo. Adoro as flores."
      },
      {
        "speaker": "b",
        "name": "Vizinha",
        "en": "See you tomorrow, Rosa.",
        "pt": "Até amanhã, Rosa."
      }
    ],
    "tip": {
      "title": "“Fine” e “well” servem para “bem”",
      "body": "“I'm fine, thank you” é a resposta clássica. Devolver com “And you?” mantém a conversa viva."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "Do que elas falaram?",
        "options": [
          "Da igreja",
          "Do mercado",
          "Do remédio",
          "Do jardim e das flores"
        ],
        "answerIndex": 3
      },
      {
        "type": "gap",
        "sentenceEn": "How ___ you today?",
        "options": [
          "is",
          "are",
          "does",
          "has"
        ],
        "answerIndex": 1,
        "pt": "Como você está hoje?"
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Estou bem, obrigada.”",
        "words": [
          "fine",
          "you",
          "thank",
          "very",
          "I'm",
          "well good"
        ],
        "answerEn": "I'm fine thank you",
        "alternatives": [
          "I'm fine thank you",
          "I am fine thank you"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "How are you today?",
        "alternatives": [
          "How are you today?"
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
      "promptPt": "Cumprimente a vizinha: pergunte como ela está e despeça-se até amanhã.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Perguntou como ela está",
          "anyOf": [
            "how are you"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Despediu-se",
          "anyOf": [
            "see you tomorrow"
          ]
        }
      ],
      "exampleEn": "How are you today? See you tomorrow."
    }
  },
  {
    "id": "seniors-20",
    "title": "Despedida com carinho",
    "track": "seniors",
    "level": "A1",
    "stage": 5,
    "order": 20,
    "theme": "Família",
    "chunks": [
      {
        "id": "s20-a",
        "text": "Thank you for everything",
        "pt": "Obrigada por tudo",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "s20-b",
        "text": "Take care of yourself",
        "pt": "Cuide-se",
        "reappearsIn": [
          "revisao"
        ]
      },
      {
        "id": "s20-c",
        "text": "Call me when you arrive",
        "pt": "Me ligue quando chegar",
        "reappearsIn": [
          "revisao"
        ]
      }
    ],
    "dialogue": [
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Time to go, Mom.",
        "pt": "Hora de ir, mãe."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Thank you for everything, dear.",
        "pt": "Obrigada por tudo, querida."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Thank you for the lunch.",
        "pt": "Obrigada pelo almoço."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Take care of yourself.",
        "pt": "Cuide-se."
      },
      {
        "speaker": "a",
        "name": "Dona Rosa",
        "en": "Call me when you arrive. I love you.",
        "pt": "Me ligue quando chegar. Eu te amo."
      },
      {
        "speaker": "b",
        "name": "Ana (filha)",
        "en": "Talk to you soon, Mom.",
        "pt": "Falo com você logo, mãe."
      }
    ],
    "tip": {
      "title": "Agradecer por algo é “thank you for”",
      "body": "“Thank you for everything”, “thank you for your help” — depois do “for” vem o motivo."
    },
    "exercises": [
      {
        "type": "comprehension",
        "questionPt": "O que a dona Rosa pediu à filha?",
        "options": [
          "Ligar quando chegar",
          "Trazer remédio",
          "Voltar amanhã",
          "Ficar para jantar"
        ],
        "answerIndex": 0
      },
      {
        "type": "gap",
        "sentenceEn": "Thank you ___ everything.",
        "options": [
          "for",
          "to",
          "of",
          "with"
        ],
        "answerIndex": 0,
        "pt": "Obrigada por tudo."
      },
      {
        "type": "wordbank",
        "promptPt": "Monte: “Obrigada por tudo.”",
        "words": [
          "to",
          "you",
          "everything",
          "for",
          "all",
          "Thank"
        ],
        "answerEn": "Thank you for everything",
        "alternatives": [
          "Thank you for everything"
        ]
      },
      {
        "type": "listenWrite",
        "phraseEn": "Call me when you arrive.",
        "alternatives": [
          "Call me when you arrive."
        ]
      },
      {
        "type": "speaking",
        "phraseEn": "Take care of yourself.",
        "pt": "Cuide-se.",
        "alternatives": [
          "Take care of yourself.",
          "take care"
        ]
      }
    ],
    "production": {
      "promptPt": "Despeça-se da sua filha: agradeça por tudo e peça para ligar quando chegar.",
      "checklist": [
        {
          "id": "c1",
          "labelPt": "Agradeceu por tudo",
          "anyOf": [
            "thank you for everything"
          ]
        },
        {
          "id": "c2",
          "labelPt": "Pediu para ligar",
          "anyOf": [
            "call me when you arrive",
            "call me"
          ]
        }
      ],
      "exampleEn": "Thank you for everything. Call me when you arrive."
    }
  }
];
