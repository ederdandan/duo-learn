import type { LessonV2 } from '../../types';

// Duo Learn v2.0 — trilha Crianças, nível A1, 20 lições (5 etapas × 4).
// Micro-história por lição, 3 chunks novos com reaparição programada,
// produção guiada avaliada no aparelho por checklist (sem IA).
export const lessons: LessonV2[] = [
  {
    id: "kids-01",
    title: "Um amigo na escola",
    track: "kids",
    level: "A1",
    stage: 1,
    order: 1,
    theme: "Escola e apresentação",
    chunks: [
      {
        id: "k01-a",
        text: "This is my...",
        pt: "Este é o meu... / Esta é a minha...",
        reappearsIn: [
          "kids-03",
          "kids-05"
        ]
      },
      {
        id: "k01-b",
        text: "Can I play?",
        pt: "Posso brincar?",
        reappearsIn: [
          "kids-02",
          "kids-11"
        ]
      },
      {
        id: "k01-c",
        text: "Let's go!",
        pt: "Vamos!",
        reappearsIn: [
          "kids-02",
          "kids-11"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "Hi! I'm Ana.",
        pt: "Oi! Eu sou a Ana."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "This is my dog.",
        pt: "Este é o meu cachorro."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Wow! Can I play?",
        pt: "Uau! Posso brincar?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Yes! Let's go!",
        pt: "Sim! Vamos!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I like your dog.",
        pt: "Eu gosto do seu cachorro."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Thank you, Leo!",
        pt: "Obrigada, Leo!"
      }
    ],
    tip: {
      title: "Ordem muda tudo",
      body: "“Can I play?” pede pra entrar na brincadeira. “I can play” é “eu sei jogar” — a ordem das palavras muda o sentido!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quem a Ana apresentou pro Leo?",
        options: [
          "Um gato",
          "Um peixe",
          "Um pássaro",
          "Um cachorro"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "___ I play?",
        options: [
          "Do",
          "Is",
          "Can",
          "I am"
        ],
        answerIndex: 2,
        pt: "Posso brincar?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Este é o meu cachorro.",
        words: [
          "dog",
          "This",
          "cat",
          "my",
          "is"
        ],
        answerEn: "This is my dog.",
        alternatives: [
          "this is my dog"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Can I play?",
        alternatives: [
          "can i play"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Let's go!",
        pt: "Vamos!",
        alternatives: [
          "lets go",
          "let us go"
        ]
      }
    ],
    production: {
      promptPt: "Apresente o seu gato e pergunte se pode brincar.",
      checklist: [
        {
          id: "c1",
          labelPt: "Apresentou com “This is my...”",
          anyOf: [
            "this is my"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou o animal",
          anyOf: [
            "cat",
            "dog",
            "bird",
            "fish",
            "rabbit"
          ]
        },
        {
          id: "c3",
          labelPt: "Perguntou “Can I play?” ou chamou “Let's go!”",
          anyOf: [
            "can i play",
            "lets go",
            "let us go"
          ]
        }
      ],
      exampleEn: "This is my cat. Can I play?"
    }
  },
  {
    id: "kids-02",
    title: "Qual é o seu nome?",
    track: "kids",
    level: "A1",
    stage: 1,
    order: 2,
    theme: "Nome e idade",
    chunks: [
      {
        id: "k02-a",
        text: "What's your name?",
        pt: "Qual é o seu nome?",
        reappearsIn: [
          "kids-04",
          "kids-07"
        ]
      },
      {
        id: "k02-b",
        text: "My name is...",
        pt: "Meu nome é...",
        reappearsIn: [
          "kids-04",
          "kids-07"
        ]
      },
      {
        id: "k02-c",
        text: "I'm seven years old",
        pt: "Tenho sete anos",
        reappearsIn: [
          "kids-04",
          "kids-07"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Hi! What's your name?",
        pt: "Oi! Qual é o seu nome?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "My name is Mia.",
        pt: "Meu nome é Mia."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I'm seven years old.",
        pt: "Tenho sete anos."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Me too! Can I play?",
        pt: "Eu também! Posso brincar?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Yes! Let's go!",
        pt: "Sim! Vamos!"
      }
    ],
    tip: {
      title: "Idade não é “have”",
      body: "Idade em inglês usa “I'm” (eu sou/estou), nunca “I have seven years”. É “I'm seven years old”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quantos anos o Leo tem?",
        options: [
          "Oito anos",
          "Cinco anos",
          "Sete anos",
          "Seis anos"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "___ seven years old.",
        options: [
          "My name",
          "I'm",
          "I have",
          "I do"
        ],
        answerIndex: 1,
        pt: "Tenho sete anos."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Qual é o seu nome?",
        words: [
          "name",
          "your",
          "is",
          "What's",
          "dog"
        ],
        answerEn: "What's your name?",
        alternatives: [
          "whats your name",
          "what is your name"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "My name is Mia.",
        alternatives: [
          "my name is mia"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I'm seven years old.",
        pt: "Tenho sete anos.",
        alternatives: [
          "im seven years old",
          "i am seven years old",
          "im 7 years old",
          "i am 7 years old"
        ]
      }
    ],
    production: {
      promptPt: "Diga seu nome e sua idade pra um amigo novo.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse o nome com “My name is...”",
          anyOf: [
            "my name is"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse a idade com “years old”",
          anyOf: [
            "years old"
          ]
        },
        {
          id: "c3",
          labelPt: "Usou “I'm” ou “I am” na idade",
          anyOf: [
            "im",
            "i am"
          ]
        }
      ],
      exampleEn: "My name is Ana. I'm seven years old."
    }
  },
  {
    id: "kids-03",
    title: "Minha mochila vermelha",
    track: "kids",
    level: "A1",
    stage: 1,
    order: 3,
    theme: "Cores e objetos da escola",
    chunks: [
      {
        id: "k03-a",
        text: "I have a...",
        pt: "Eu tenho um/uma...",
        reappearsIn: [
          "kids-05",
          "kids-07"
        ]
      },
      {
        id: "k03-b",
        text: "What color is it?",
        pt: "De que cor é?",
        reappearsIn: [
          "kids-05",
          "kids-08"
        ]
      },
      {
        id: "k03-c",
        text: "It's red",
        pt: "É vermelho(a)",
        reappearsIn: [
          "kids-05",
          "kids-08"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "I have a backpack.",
        pt: "Eu tenho uma mochila."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "What color is it?",
        pt: "De que cor é?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "It's red.",
        pt: "É vermelha."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "This is my backpack.",
        pt: "Esta é a minha mochila."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "It's blue! I like it.",
        pt: "É azul! Eu gosto dela."
      }
    ],
    tip: {
      title: "Cor vem antes",
      body: "Em inglês a cor vem antes da coisa: “red backpack” (mochila vermelha). Nada de “backpack red”!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "De que cor é a mochila da Ana?",
        options: [
          "Amarela",
          "Vermelha",
          "Azul",
          "Verde"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "I have a red ___.",
        options: [
          "backpack",
          "backpacks",
          "red backpack",
          "backpack red"
        ],
        answerIndex: 0,
        pt: "Eu tenho uma mochila vermelha."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Eu tenho uma mochila vermelha.",
        words: [
          "backpack",
          "red",
          "have",
          "a",
          "I",
          "blue"
        ],
        answerEn: "I have a red backpack.",
        alternatives: [
          "i have a red backpack"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "What color is it?",
        alternatives: [
          "what color is it"
        ]
      },
      {
        type: "speaking",
        phraseEn: "It's red.",
        pt: "É vermelha.",
        alternatives: [
          "its red",
          "it is red"
        ]
      }
    ],
    production: {
      promptPt: "Conte o que você tem e de que cor é.",
      checklist: [
        {
          id: "c1",
          labelPt: "Usou “I have a...”",
          anyOf: [
            "i have a",
            "i have an"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou um objeto",
          anyOf: [
            "backpack",
            "book",
            "pencil",
            "ball",
            "toy"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse a cor com “It's...”",
          anyOf: [
            "its red",
            "its blue",
            "its green",
            "its yellow",
            "it is red",
            "it is blue",
            "it is green",
            "it is yellow"
          ]
        }
      ],
      exampleEn: "I have a book. It's blue."
    }
  },
  {
    id: "kids-04",
    title: "Não entendi, professora",
    track: "kids",
    level: "A1",
    stage: 1,
    order: 4,
    theme: "Pedir ajuda na escola",
    chunks: [
      {
        id: "k04-a",
        text: "Can I go to the bathroom?",
        pt: "Posso ir ao banheiro?",
        reappearsIn: [
          "kids-06",
          "kids-09"
        ]
      },
      {
        id: "k04-b",
        text: "I don't understand",
        pt: "Eu não entendi",
        reappearsIn: [
          "kids-06",
          "kids-09"
        ]
      },
      {
        id: "k04-c",
        text: "Help me, please",
        pt: "Me ajuda, por favor",
        reappearsIn: [
          "kids-06",
          "kids-09"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Help me, please.",
        pt: "Me ajuda, por favor."
      },
      {
        speaker: "b",
        name: "Teacher",
        en: "Sure, Mia.",
        pt: "Claro, Mia."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "I don't understand.",
        pt: "Eu não entendi."
      },
      {
        speaker: "b",
        name: "Teacher",
        en: "Look at the picture.",
        pt: "Olha a figura."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Can I go to the bathroom?",
        pt: "Posso ir ao banheiro?"
      },
      {
        speaker: "b",
        name: "Teacher",
        en: "Yes, you can.",
        pt: "Sim, pode."
      }
    ],
    tip: {
      title: "“Don't” é o “não”",
      body: "“I don't understand” é “eu não entendi”. Sem o “don't”, vira o contrário: “eu entendi”!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia não conseguiu fazer?",
        options: [
          "Entender a lição",
          "Abrir a mochila",
          "Achar o lápis",
          "Ouvir a professora"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I ___ understand.",
        options: [
          "do",
          "am not",
          "can",
          "don't"
        ],
        answerIndex: 3,
        pt: "Eu não entendi."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Posso ir ao banheiro?",
        words: [
          "bathroom",
          "go",
          "Can",
          "the",
          "to",
          "I",
          "play"
        ],
        answerEn: "Can I go to the bathroom?",
        alternatives: [
          "can i go to the bathroom"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I don't understand.",
        alternatives: [
          "i dont understand",
          "i do not understand"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Help me, please.",
        pt: "Me ajuda, por favor.",
        alternatives: [
          "help me please",
          "help me"
        ]
      }
    ],
    production: {
      promptPt: "Você não entendeu a lição. Peça ajuda à professora.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse que não entendeu, com “don't”",
          anyOf: [
            "i dont understand",
            "i do not understand"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu ajuda com “Help me”",
          anyOf: [
            "help me"
          ]
        },
        {
          id: "c3",
          labelPt: "Usou “please”",
          anyOf: [
            "please"
          ]
        }
      ],
      exampleEn: "I don't understand. Help me, please."
    }
  },
  {
    id: "kids-05",
    title: "Minha família",
    track: "kids",
    level: "A1",
    stage: 2,
    order: 5,
    theme: "Família",
    chunks: [
      {
        id: "k05-a",
        text: "She is my sister",
        pt: "Ela é minha irmã",
        reappearsIn: [
          "kids-07",
          "kids-10"
        ]
      },
      {
        id: "k05-b",
        text: "He is my brother",
        pt: "Ele é meu irmão",
        reappearsIn: [
          "kids-07",
          "kids-10"
        ]
      },
      {
        id: "k05-c",
        text: "I love my family",
        pt: "Eu amo minha família",
        reappearsIn: [
          "kids-07",
          "kids-10"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "This is my family.",
        pt: "Esta é a minha família."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "She is my sister.",
        pt: "Ela é minha irmã."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "He is your brother?",
        pt: "Ele é seu irmão?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Yes! He is my brother.",
        pt: "Sim! Ele é meu irmão."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I love my family too.",
        pt: "Eu também amo minha família."
      }
    ],
    tip: {
      title: "“She” e “he”",
      body: "“She” é ela, “he” é ele. Trocar os dois é o erro clássico — irmã é “she”, irmão é “he”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quem é a menina da foto?",
        options: [
          "A mãe da Ana",
          "A prima da Ana",
          "A amiga da Ana",
          "A irmã da Ana"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "___ is my sister.",
        options: [
          "It",
          "I am",
          "She",
          "He"
        ],
        answerIndex: 2,
        pt: "Ela é minha irmã."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Ele é meu irmão.",
        words: [
          "brother",
          "my",
          "He",
          "sister",
          "is"
        ],
        answerEn: "He is my brother.",
        alternatives: [
          "he is my brother",
          "hes my brother"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I love my family.",
        alternatives: [
          "i love my family"
        ]
      },
      {
        type: "speaking",
        phraseEn: "She is my sister.",
        pt: "Ela é minha irmã.",
        alternatives: [
          "she is my sister",
          "shes my sister"
        ]
      }
    ],
    production: {
      promptPt: "Apresente sua irmã ou seu irmão e fale da família.",
      checklist: [
        {
          id: "c1",
          labelPt: "Apresentou com “She is” ou “He is”",
          anyOf: [
            "she is my",
            "he is my",
            "shes my",
            "hes my"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou sister ou brother",
          anyOf: [
            "sister",
            "brother"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse “I love my family”",
          anyOf: [
            "i love my family"
          ]
        }
      ],
      exampleEn: "She is my sister. I love my family."
    }
  },
  {
    id: "kids-06",
    title: "Onde está meu livro?",
    track: "kids",
    level: "A1",
    stage: 2,
    order: 6,
    theme: "Casa e lugares",
    chunks: [
      {
        id: "k06-a",
        text: "Where is my...?",
        pt: "Onde está meu/minha...?",
        reappearsIn: [
          "kids-08",
          "kids-11"
        ]
      },
      {
        id: "k06-b",
        text: "It's on the table",
        pt: "Está em cima da mesa",
        reappearsIn: [
          "kids-08",
          "kids-11"
        ]
      },
      {
        id: "k06-c",
        text: "It's in my room",
        pt: "Está no meu quarto",
        reappearsIn: [
          "kids-08",
          "kids-15"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Where is my book?",
        pt: "Onde está meu livro?"
      },
      {
        speaker: "b",
        name: "Mom",
        en: "It's on the table.",
        pt: "Está em cima da mesa."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I don't see it.",
        pt: "Não estou vendo."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "It's in your room.",
        pt: "Está no seu quarto."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Yes! Thank you, Mom.",
        pt: "Sim! Obrigado, mãe."
      }
    ],
    tip: {
      title: "“In” e “on”",
      body: "“In” é dentro (in my room = no quarto) e “on” é em cima (on the table = na mesa). Não troque!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Onde o livro estava de verdade?",
        options: [
          "Na mochila",
          "Na escola",
          "No quarto do Leo",
          "Em cima da mesa"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "It's ___ the table.",
        options: [
          "under",
          "on",
          "in",
          "at"
        ],
        answerIndex: 1,
        pt: "Está em cima da mesa."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Onde está meu livro?",
        words: [
          "book",
          "is",
          "Where",
          "my",
          "color"
        ],
        answerEn: "Where is my book?",
        alternatives: [
          "where is my book",
          "wheres my book"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "It's in my room.",
        alternatives: [
          "its in my room",
          "it is in my room"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Where is my book?",
        pt: "Onde está meu livro?",
        alternatives: [
          "where is my book",
          "wheres my book"
        ]
      }
    ],
    production: {
      promptPt: "Pergunte onde está seu brinquedo e diga um lugar possível.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou com “Where is my...?”",
          anyOf: [
            "where is my"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou o objeto",
          anyOf: [
            "toy",
            "book",
            "ball",
            "pencil",
            "backpack"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse um lugar com in/on",
          anyOf: [
            "in my room",
            "on the table",
            "in the box",
            "on the bed"
          ]
        }
      ],
      exampleEn: "Where is my ball? It's in my room."
    }
  },
  {
    id: "kids-07",
    title: "Hora do lanche",
    track: "kids",
    level: "A1",
    stage: 2,
    order: 7,
    theme: "Comida simples",
    chunks: [
      {
        id: "k07-a",
        text: "I want an apple",
        pt: "Eu quero uma maçã",
        reappearsIn: [
          "kids-09",
          "kids-12"
        ]
      },
      {
        id: "k07-b",
        text: "I'm hungry",
        pt: "Estou com fome",
        reappearsIn: [
          "kids-09",
          "kids-12"
        ]
      },
      {
        id: "k07-c",
        text: "Thank you very much",
        pt: "Muito obrigado(a)",
        reappearsIn: [
          "kids-09",
          "kids-17"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "I'm hungry.",
        pt: "Estou com fome."
      },
      {
        speaker: "b",
        name: "Dad",
        en: "I have an apple.",
        pt: "Eu tenho uma maçã."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "I want an apple, please.",
        pt: "Eu quero uma maçã, por favor."
      },
      {
        speaker: "b",
        name: "Dad",
        en: "Here you go.",
        pt: "Aqui está."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Thank you very much!",
        pt: "Muito obrigada!"
      }
    ],
    tip: {
      title: "“A” ou “an”?",
      body: "Antes de som de vogal, usa “an”: “an apple”, “an orange”. Antes dos outros sons, “a”: “a banana”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia queria comer?",
        options: [
          "Um bolo",
          "Uma maçã",
          "Uma banana",
          "Um sanduíche"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "I want ___ apple.",
        options: [
          "an",
          "a",
          "the",
          "my"
        ],
        answerIndex: 0,
        pt: "Eu quero uma maçã."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Estou com fome.",
        words: [
          "hungry",
          "I'm",
          "apple",
          "have"
        ],
        answerEn: "I'm hungry.",
        alternatives: [
          "im hungry",
          "i am hungry"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Thank you very much!",
        alternatives: [
          "thank you very much",
          "thanks very much"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I want an apple, please.",
        pt: "Eu quero uma maçã, por favor.",
        alternatives: [
          "i want an apple please",
          "i want an apple"
        ]
      }
    ],
    production: {
      promptPt: "Você está com fome. Peça uma fruta e agradeça.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I'm hungry”",
          anyOf: [
            "im hungry",
            "i am hungry"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu com “I want”",
          anyOf: [
            "i want a",
            "i want an"
          ]
        },
        {
          id: "c3",
          labelPt: "Agradeceu",
          anyOf: [
            "thank you"
          ]
        }
      ],
      exampleEn: "I'm hungry. I want a banana. Thank you very much!"
    }
  },
  {
    id: "kids-08",
    title: "Eu não gosto disso",
    track: "kids",
    level: "A1",
    stage: 2,
    order: 8,
    theme: "Gostos e preferências",
    chunks: [
      {
        id: "k08-a",
        text: "I like...",
        pt: "Eu gosto de...",
        reappearsIn: [
          "kids-09",
          "kids-10"
        ]
      },
      {
        id: "k08-b",
        text: "I don't like...",
        pt: "Eu não gosto de...",
        reappearsIn: [
          "kids-10",
          "kids-13"
        ]
      },
      {
        id: "k08-c",
        text: "Me too!",
        pt: "Eu também!",
        reappearsIn: [
          "kids-10",
          "kids-13"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "I like bananas.",
        pt: "Eu gosto de banana."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Me too!",
        pt: "Eu também!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "I don't like onions.",
        pt: "Eu não gosto de cebola."
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I don't like onions either.",
        pt: "Eu também não gosto de cebola."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "We like apples!",
        pt: "A gente gosta de maçã!"
      }
    ],
    tip: {
      title: "“Like” sem “of”",
      body: "“Gosto de banana” é só “I like bananas” — sem “of” no meio. E o “não” é o “don't” antes do “like”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Do que os dois NÃO gostam?",
        options: [
          "De cebola",
          "De banana",
          "De maçã",
          "De laranja"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I ___ like onions.",
        options: [
          "do",
          "am",
          "can",
          "don't"
        ],
        answerIndex: 3,
        pt: "Eu não gosto de cebola."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Eu gosto de banana.",
        words: [
          "bananas",
          "like",
          "I",
          "onions",
          "don't"
        ],
        answerEn: "I like bananas.",
        alternatives: [
          "i like bananas",
          "i like banana"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I don't like onions.",
        alternatives: [
          "i dont like onions",
          "i do not like onions"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Me too!",
        pt: "Eu também!",
        alternatives: [
          "me too"
        ]
      }
    ],
    production: {
      promptPt: "Diga uma comida que você gosta e uma que não gosta.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse do que gosta com “I like”",
          anyOf: [
            "i like"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse do que não gosta, com “don't”",
          anyOf: [
            "i dont like",
            "i do not like"
          ]
        },
        {
          id: "c3",
          labelPt: "Citou comidas",
          anyOf: [
            "banana",
            "bananas",
            "apple",
            "apples",
            "onion",
            "onions",
            "orange",
            "oranges",
            "cake",
            "pizza"
          ]
        }
      ],
      exampleEn: "I like apples. I don't like onions."
    }
  },
  {
    id: "kids-09",
    title: "Olha o elefante!",
    track: "kids",
    level: "A1",
    stage: 3,
    order: 9,
    theme: "Animais do zoológico",
    chunks: [
      {
        id: "k09-a",
        text: "Look at the...!",
        pt: "Olha o/a...!",
        reappearsIn: [
          "kids-12",
          "kids-18"
        ]
      },
      {
        id: "k09-b",
        text: "It's big",
        pt: "Ele é grande",
        reappearsIn: [
          "kids-11",
          "kids-14"
        ]
      },
      {
        id: "k09-c",
        text: "It can run",
        pt: "Ele sabe/consegue correr",
        reappearsIn: [
          "kids-11",
          "kids-14"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Look at the elephant!",
        pt: "Olha o elefante!"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "It's big!",
        pt: "Ele é grande!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "It can run.",
        pt: "Ele consegue correr."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Look at the monkey!",
        pt: "Olha o macaco!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I like monkeys.",
        pt: "Eu gosto de macacos."
      }
    ],
    tip: {
      title: "Animal é “it”",
      body: "Animal em inglês é “it”, não “he” nem “she”: “It's big”, “It can run”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Qual animal é grande?",
        options: [
          "O macaco",
          "O gato",
          "O pássaro",
          "O elefante"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "Look ___ the elephant!",
        options: [
          "in",
          "on",
          "at",
          "for"
        ],
        answerIndex: 2,
        pt: "Olha o elefante!"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Ele consegue correr.",
        words: [
          "run",
          "can",
          "It",
          "big",
          "like"
        ],
        answerEn: "It can run.",
        alternatives: [
          "it can run"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Look at the elephant!",
        alternatives: [
          "look at the elephant"
        ]
      },
      {
        type: "speaking",
        phraseEn: "It's big!",
        pt: "Ele é grande!",
        alternatives: [
          "its big",
          "it is big"
        ]
      }
    ],
    production: {
      promptPt: "Mostre um animal pro amigo e diga como ele é.",
      checklist: [
        {
          id: "c1",
          labelPt: "Mostrou com “Look at the...”",
          anyOf: [
            "look at the"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou um animal",
          anyOf: [
            "elephant",
            "monkey",
            "dog",
            "cat",
            "bird",
            "lion"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse como ele é",
          anyOf: [
            "its big",
            "its small",
            "it can run",
            "it can jump",
            "it is big",
            "it is small"
          ]
        }
      ],
      exampleEn: "Look at the lion! It's big."
    }
  },
  {
    id: "kids-10",
    title: "Cadê meu gato?",
    track: "kids",
    level: "A1",
    stage: 3,
    order: 10,
    theme: "Procurando o animal de estimação",
    chunks: [
      {
        id: "k10-a",
        text: "I can't find...",
        pt: "Não consigo achar...",
        reappearsIn: [
          "kids-12",
          "kids-19"
        ]
      },
      {
        id: "k10-b",
        text: "Under the bed",
        pt: "Embaixo da cama",
        reappearsIn: [
          "kids-12",
          "kids-15"
        ]
      },
      {
        id: "k10-c",
        text: "There it is!",
        pt: "Ali está ele!",
        reappearsIn: [
          "kids-12",
          "kids-15"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "I can't find my cat.",
        pt: "Não consigo achar meu gato."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Where is your cat?",
        pt: "Onde está seu gato?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Under the bed?",
        pt: "Embaixo da cama?"
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Look! There it is!",
        pt: "Olha! Ali está ele!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "I love my cat.",
        pt: "Eu amo meu gato."
      }
    ],
    tip: {
      title: "“Can't” é “não consigo”",
      body: "“I can't find” é “não consigo achar”. Sem o “n't” vira “consigo achar” — o oposto!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Onde o gato estava escondido?",
        options: [
          "Em cima da mesa",
          "Na mochila",
          "Embaixo da cama",
          "No quarto da mãe"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "I ___ find my cat.",
        options: [
          "am not",
          "can't",
          "can",
          "don't can"
        ],
        answerIndex: 1,
        pt: "Não consigo achar meu gato."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Ali está ele!",
        words: [
          "is",
          "There",
          "it",
          "cat",
          "under"
        ],
        answerEn: "There it is!",
        alternatives: [
          "there it is"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I can't find my cat.",
        alternatives: [
          "i cant find my cat",
          "i cannot find my cat",
          "i can not find my cat"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Under the bed.",
        pt: "Embaixo da cama.",
        alternatives: [
          "under the bed"
        ]
      }
    ],
    production: {
      promptPt: "Você perdeu seu cachorro. Diga que não acha e um lugar pra procurar.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse que não acha, com “can't”",
          anyOf: [
            "i cant find",
            "i cannot find",
            "i can not find"
          ]
        },
        {
          id: "c2",
          labelPt: "Citou o animal",
          anyOf: [
            "cat",
            "dog",
            "bird",
            "rabbit"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse um lugar",
          anyOf: [
            "under the bed",
            "in my room",
            "on the table",
            "under the table"
          ]
        }
      ],
      exampleEn: "I can't find my dog. Under the bed?"
    }
  },
  {
    id: "kids-11",
    title: "Dia de chuva",
    track: "kids",
    level: "A1",
    stage: 3,
    order: 11,
    theme: "Tempo e natureza",
    chunks: [
      {
        id: "k11-a",
        text: "It's raining",
        pt: "Está chovendo",
        reappearsIn: [
          "kids-13",
          "kids-16"
        ]
      },
      {
        id: "k11-b",
        text: "I need an umbrella",
        pt: "Preciso de um guarda-chuva",
        reappearsIn: [
          "kids-13",
          "kids-16"
        ]
      },
      {
        id: "k11-c",
        text: "Let's stay home",
        pt: "Vamos ficar em casa",
        reappearsIn: [
          "kids-13",
          "kids-14"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Look! It's raining.",
        pt: "Olha! Está chovendo."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "I need an umbrella.",
        pt: "Preciso de um guarda-chuva."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Let's stay home.",
        pt: "Vamos ficar em casa."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "Can I play here?",
        pt: "Posso brincar aqui?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Yes! Let's go!",
        pt: "Sim! Vamos!"
      }
    ],
    tip: {
      title: "Chuva é “it's”",
      body: "“Está chovendo” é “It's raining” — sempre com “it” na frente, igual “It's red” e “It's big”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que eles vão ficar em casa?",
        options: [
          "Porque estão doentes",
          "Porque está chovendo",
          "Porque está frio",
          "Porque é noite"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "It's ___.",
        options: [
          "raining",
          "rain",
          "rains",
          "rainy day"
        ],
        answerIndex: 0,
        pt: "Está chovendo."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Preciso de um guarda-chuva.",
        words: [
          "umbrella",
          "an",
          "need",
          "I",
          "apple"
        ],
        answerEn: "I need an umbrella.",
        alternatives: [
          "i need an umbrella"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "It's raining.",
        alternatives: [
          "its raining",
          "it is raining"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Let's stay home.",
        pt: "Vamos ficar em casa.",
        alternatives: [
          "lets stay home",
          "let us stay home"
        ]
      }
    ],
    production: {
      promptPt: "Está chovendo. Diga o tempo e chame pra ficar em casa.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “It's raining”",
          anyOf: [
            "its raining",
            "it is raining"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu o guarda-chuva ou chamou pra casa",
          anyOf: [
            "i need an umbrella",
            "lets stay home",
            "let us stay home"
          ]
        }
      ],
      exampleEn: "It's raining. Let's stay home."
    }
  },
  {
    id: "kids-12",
    title: "Vamos jogar bola?",
    track: "kids",
    level: "A1",
    stage: 3,
    order: 12,
    theme: "Brincadeira no parque",
    chunks: [
      {
        id: "k12-a",
        text: "Do you want to play?",
        pt: "Você quer brincar?",
        reappearsIn: [
          "kids-14",
          "kids-20"
        ]
      },
      {
        id: "k12-b",
        text: "Yes, I do",
        pt: "Sim, quero",
        reappearsIn: [
          "kids-14",
          "kids-20"
        ]
      },
      {
        id: "k12-c",
        text: "Good job!",
        pt: "Muito bem!",
        reappearsIn: [
          "kids-14",
          "kids-19"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "Do you want to play?",
        pt: "Você quer brincar?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Yes, I do!",
        pt: "Sim, quero!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Look at the ball!",
        pt: "Olha a bola!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "It can go fast!",
        pt: "Ela vai rápido!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Good job, Leo!",
        pt: "Muito bem, Leo!"
      }
    ],
    tip: {
      title: "Pergunta com “do”",
      body: "“Você quer...?” começa com “Do you want...?” e a resposta curta é “Yes, I do” — o “do” aparece nos dois."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O Leo quer brincar?",
        options: [
          "Sim, ele quer",
          "Não, ele está cansado",
          "Ele quer comer",
          "Ele quer dormir"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "___ you want to play?",
        options: [
          "Are",
          "Is",
          "Can do",
          "Do"
        ],
        answerIndex: 3,
        pt: "Você quer brincar?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Muito bem!",
        words: [
          "job",
          "Good",
          "play",
          "ball"
        ],
        answerEn: "Good job!",
        alternatives: [
          "good job"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Do you want to play?",
        alternatives: [
          "do you want to play",
          "do you wanna play"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Yes, I do.",
        pt: "Sim, quero.",
        alternatives: [
          "yes i do"
        ]
      }
    ],
    production: {
      promptPt: "Convide um amigo pra brincar e elogie ele.",
      checklist: [
        {
          id: "c1",
          labelPt: "Convidou com “Do you want to play?”",
          anyOf: [
            "do you want to play"
          ]
        },
        {
          id: "c2",
          labelPt: "Elogiou com “Good job!”",
          anyOf: [
            "good job"
          ]
        },
        {
          id: "c3",
          labelPt: "Citou a brincadeira ou a bola",
          anyOf: [
            "ball",
            "soccer",
            "play"
          ]
        }
      ],
      exampleEn: "Do you want to play? Good job!"
    }
  },
  {
    id: "kids-13",
    title: "Café da manhã",
    track: "kids",
    level: "A1",
    stage: 4,
    order: 13,
    theme: "Comida e pedidos",
    chunks: [
      {
        id: "k13-a",
        text: "Can I have...?",
        pt: "Você pode me dar...?",
        reappearsIn: [
          "kids-15",
          "kids-18"
        ]
      },
      {
        id: "k13-b",
        text: "More juice, please",
        pt: "Mais suco, por favor",
        reappearsIn: [
          "kids-15",
          "kids-18"
        ]
      },
      {
        id: "k13-c",
        text: "It's yummy",
        pt: "Está gostoso",
        reappearsIn: [
          "kids-15",
          "kids-18"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "Can I have juice?",
        pt: "Você pode me dar suco?"
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Yes. Here you go.",
        pt: "Sim. Aqui está."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "It's yummy!",
        pt: "Está gostoso!"
      },
      {
        speaker: "b",
        name: "Mom",
        en: "More juice?",
        pt: "Mais suco?"
      },
      {
        speaker: "a",
        name: "Mia",
        en: "More juice, please.",
        pt: "Mais suco, por favor."
      }
    ],
    tip: {
      title: "Pedir com “Can I have?”",
      body: "“Can I have...?” é o jeito educado de pedir comida. “I want” sozinho soa como ordem."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que a Mia pediu de novo?",
        options: [
          "Mais bolo",
          "Mais leite",
          "Mais pão",
          "Mais suco"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "Can I ___ juice?",
        options: [
          "am",
          "do have",
          "have",
          "has"
        ],
        answerIndex: 2,
        pt: "Você pode me dar suco?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Mais suco, por favor.",
        words: [
          "please",
          "juice",
          "More",
          "yummy"
        ],
        answerEn: "More juice, please.",
        alternatives: [
          "more juice please",
          "more juice"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Can I have juice?",
        alternatives: [
          "can i have juice",
          "can i have some juice"
        ]
      },
      {
        type: "speaking",
        phraseEn: "It's yummy!",
        pt: "Está gostoso!",
        alternatives: [
          "its yummy",
          "it is yummy"
        ]
      }
    ],
    production: {
      promptPt: "Peça um suco, diga que está gostoso e peça mais.",
      checklist: [
        {
          id: "c1",
          labelPt: "Pediu com “Can I have...?”",
          anyOf: [
            "can i have"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “It's yummy”",
          anyOf: [
            "its yummy",
            "it is yummy"
          ]
        },
        {
          id: "c3",
          labelPt: "Pediu mais com “More... please”",
          anyOf: [
            "more juice please",
            "more please"
          ]
        }
      ],
      exampleEn: "Can I have juice? It's yummy! More juice, please."
    }
  },
  {
    id: "kids-14",
    title: "Minha cabeça dói",
    track: "kids",
    level: "A1",
    stage: 4,
    order: 14,
    theme: "Corpo e saúde",
    chunks: [
      {
        id: "k14-a",
        text: "My head hurts",
        pt: "Minha cabeça dói",
        reappearsIn: [
          "kids-16",
          "kids-19"
        ]
      },
      {
        id: "k14-b",
        text: "I feel sick",
        pt: "Estou me sentindo mal",
        reappearsIn: [
          "kids-16",
          "kids-19"
        ]
      },
      {
        id: "k14-c",
        text: "I need help",
        pt: "Preciso de ajuda",
        reappearsIn: [
          "kids-16",
          "kids-19"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Mom, I feel sick.",
        pt: "Mãe, estou me sentindo mal."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Oh no! What hurts?",
        pt: "Ah, não! O que dói?"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "My head hurts.",
        pt: "Minha cabeça dói."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Let's stay home.",
        pt: "Vamos ficar em casa."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "I need help, please.",
        pt: "Preciso de ajuda, por favor."
      }
    ],
    tip: {
      title: "Dor é “hurts”",
      body: "“Minha cabeça dói” é “My head hurts”. Não é “I have pain in head” — guarda o bloco inteiro."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que está doendo no Leo?",
        options: [
          "O pé",
          "O dente",
          "A cabeça",
          "A barriga"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "My head ___.",
        options: [
          "hurting",
          "hurts",
          "hurt",
          "pain"
        ],
        answerIndex: 1,
        pt: "Minha cabeça dói."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Estou me sentindo mal.",
        words: [
          "sick",
          "feel",
          "I",
          "head",
          "hurts"
        ],
        answerEn: "I feel sick.",
        alternatives: [
          "i feel sick"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "My head hurts.",
        alternatives: [
          "my head hurts"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I need help, please.",
        pt: "Preciso de ajuda, por favor.",
        alternatives: [
          "i need help please",
          "i need help"
        ]
      }
    ],
    production: {
      promptPt: "Você está mal. Diga o que dói e peça ajuda.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse que está mal ou o que dói",
          anyOf: [
            "i feel sick",
            "my head hurts",
            "my stomach hurts"
          ]
        },
        {
          id: "c2",
          labelPt: "Pediu ajuda",
          anyOf: [
            "i need help",
            "help me"
          ]
        }
      ],
      exampleEn: "I feel sick. My head hurts. I need help, please."
    }
  },
  {
    id: "kids-15",
    title: "Que horas são?",
    track: "kids",
    level: "A1",
    stage: 4,
    order: 15,
    theme: "Horas e rotina",
    chunks: [
      {
        id: "k15-a",
        text: "What time is it?",
        pt: "Que horas são?",
        reappearsIn: [
          "kids-17",
          "kids-20"
        ]
      },
      {
        id: "k15-b",
        text: "It's seven o'clock",
        pt: "São sete horas",
        reappearsIn: [
          "kids-17",
          "kids-20"
        ]
      },
      {
        id: "k15-c",
        text: "Time for school",
        pt: "Hora da escola",
        reappearsIn: [
          "kids-17",
          "kids-20"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "What time is it?",
        pt: "Que horas são?"
      },
      {
        speaker: "b",
        name: "Dad",
        en: "It's seven o'clock.",
        pt: "São sete horas."
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Time for school!",
        pt: "Hora da escola!"
      },
      {
        speaker: "b",
        name: "Dad",
        en: "Where is your backpack?",
        pt: "Onde está sua mochila?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "It's in my room.",
        pt: "Está no meu quarto."
      }
    ],
    tip: {
      title: "Hora também é “it's”",
      body: "“São sete horas” é “It's seven o'clock” — o mesmo “it's” da cor, do tamanho e da chuva."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Que horas são na historinha?",
        options: [
          "Nove horas",
          "Sete horas",
          "Seis horas",
          "Oito horas"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "What ___ is it?",
        options: [
          "time",
          "hour",
          "clock",
          "times"
        ],
        answerIndex: 0,
        pt: "Que horas são?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: São sete horas.",
        words: [
          "o'clock",
          "seven",
          "It's",
          "time",
          "school"
        ],
        answerEn: "It's seven o'clock.",
        alternatives: [
          "its seven oclock",
          "it is seven oclock",
          "its 7 oclock",
          "it is 7 oclock"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "What time is it?",
        alternatives: [
          "what time is it"
        ]
      },
      {
        type: "speaking",
        phraseEn: "It's seven o'clock.",
        pt: "São sete horas.",
        alternatives: [
          "its seven oclock",
          "it is seven oclock",
          "its 7 oclock",
          "it is 7 oclock"
        ]
      }
    ],
    production: {
      promptPt: "Pergunte as horas e diga que é hora da escola.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou “What time is it?”",
          anyOf: [
            "what time is it"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse a hora com “o'clock”",
          anyOf: [
            "oclock"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse “Time for school”",
          anyOf: [
            "time for school"
          ]
        }
      ],
      exampleEn: "What time is it? It's seven o'clock. Time for school!"
    }
  },
  {
    id: "kids-16",
    title: "Hora de dormir",
    track: "kids",
    level: "A1",
    stage: 4,
    order: 16,
    theme: "Rotina da noite",
    chunks: [
      {
        id: "k16-a",
        text: "I'm sleepy",
        pt: "Estou com sono",
        reappearsIn: [
          "kids-18",
          "revisao"
        ]
      },
      {
        id: "k16-b",
        text: "Good night",
        pt: "Boa noite",
        reappearsIn: [
          "kids-18",
          "revisao"
        ]
      },
      {
        id: "k16-c",
        text: "See you tomorrow",
        pt: "Até amanhã",
        reappearsIn: [
          "kids-18",
          "kids-20"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Mia",
        en: "I'm sleepy.",
        pt: "Estou com sono."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Time for bed.",
        pt: "Hora de ir pra cama."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "Good night, Mom.",
        pt: "Boa noite, mãe."
      },
      {
        speaker: "b",
        name: "Mom",
        en: "Good night, Mia.",
        pt: "Boa noite, Mia."
      },
      {
        speaker: "a",
        name: "Mia",
        en: "See you tomorrow!",
        pt: "Até amanhã!"
      }
    ],
    tip: {
      title: "Sono é “I'm sleepy”",
      body: "“Estou com sono” é “I'm sleepy”, igual “I'm hungry” (fome). Nada de “I have sleep”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Por que a Mia vai pra cama?",
        options: [
          "Porque está com sono",
          "Porque está com fome",
          "Porque está doente",
          "Porque está chovendo"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I'm ___.",
        options: [
          "sleep",
          "sleeps",
          "with sleep",
          "sleepy"
        ],
        answerIndex: 3,
        pt: "Estou com sono."
      },
      {
        type: "wordbank",
        promptPt: "Monte: Até amanhã!",
        words: [
          "tomorrow",
          "you",
          "See",
          "night",
          "good"
        ],
        answerEn: "See you tomorrow!",
        alternatives: [
          "see you tomorrow"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "I'm sleepy.",
        alternatives: [
          "im sleepy",
          "i am sleepy"
        ]
      },
      {
        type: "speaking",
        phraseEn: "Good night.",
        pt: "Boa noite.",
        alternatives: [
          "good night"
        ]
      }
    ],
    production: {
      promptPt: "Você está com sono. Diga boa noite e até amanhã.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I'm sleepy”",
          anyOf: [
            "im sleepy",
            "i am sleepy"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “Good night”",
          anyOf: [
            "good night"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse “See you tomorrow”",
          anyOf: [
            "see you tomorrow"
          ]
        }
      ],
      exampleEn: "I'm sleepy. Good night. See you tomorrow!"
    }
  },
  {
    id: "kids-17",
    title: "Feliz aniversário!",
    track: "kids",
    level: "A1",
    stage: 5,
    order: 17,
    theme: "Aniversário e idade",
    chunks: [
      {
        id: "k17-a",
        text: "Happy birthday!",
        pt: "Feliz aniversário!",
        reappearsIn: [
          "kids-19",
          "revisao"
        ]
      },
      {
        id: "k17-b",
        text: "How old are you?",
        pt: "Quantos anos você tem?",
        reappearsIn: [
          "kids-19",
          "revisao"
        ]
      },
      {
        id: "k17-c",
        text: "This is for you",
        pt: "Isto é pra você",
        reappearsIn: [
          "kids-19",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Happy birthday, Ana!",
        pt: "Feliz aniversário, Ana!"
      },
      {
        speaker: "b",
        name: "Ana",
        en: "Thank you very much!",
        pt: "Muito obrigada!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "How old are you?",
        pt: "Quantos anos você tem?"
      },
      {
        speaker: "b",
        name: "Ana",
        en: "I'm eight years old.",
        pt: "Tenho oito anos."
      },
      {
        speaker: "a",
        name: "Leo",
        en: "This is for you.",
        pt: "Isto é pra você."
      }
    ],
    tip: {
      title: "Idade pergunta com “old”",
      body: "“Quantos anos você tem?” é “How old are you?” — e a resposta continua “I'm eight years old”, sem “have”."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quantos anos a Ana fez?",
        options: [
          "Sete anos",
          "Nove anos",
          "Seis anos",
          "Oito anos"
        ],
        answerIndex: 3
      },
      {
        type: "gap",
        sentenceEn: "How ___ are you?",
        options: [
          "much",
          "age",
          "old",
          "many years"
        ],
        answerIndex: 2,
        pt: "Quantos anos você tem?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Feliz aniversário!",
        words: [
          "birthday",
          "Happy",
          "old",
          "you"
        ],
        answerEn: "Happy birthday!",
        alternatives: [
          "happy birthday"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "How old are you?",
        alternatives: [
          "how old are you"
        ]
      },
      {
        type: "speaking",
        phraseEn: "This is for you.",
        pt: "Isto é pra você.",
        alternatives: [
          "this is for you",
          "this ones for you"
        ]
      }
    ],
    production: {
      promptPt: "Dê parabéns, pergunte a idade e entregue o presente.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “Happy birthday!”",
          anyOf: [
            "happy birthday"
          ]
        },
        {
          id: "c2",
          labelPt: "Perguntou “How old are you?”",
          anyOf: [
            "how old are you"
          ]
        },
        {
          id: "c3",
          labelPt: "Entregou com “This is for you”",
          anyOf: [
            "this is for you"
          ]
        }
      ],
      exampleEn: "Happy birthday! How old are you? This is for you."
    }
  },
  {
    id: "kids-18",
    title: "Na loja de brinquedos",
    track: "kids",
    level: "A1",
    stage: 5,
    order: 18,
    theme: "Preço e compras",
    chunks: [
      {
        id: "k18-a",
        text: "How much is it?",
        pt: "Quanto custa?",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      },
      {
        id: "k18-b",
        text: "It's ten dollars",
        pt: "Custa dez dólares",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      },
      {
        id: "k18-c",
        text: "I want this one",
        pt: "Eu quero este",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "Look at the toy!",
        pt: "Olha o brinquedo!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "I want this one.",
        pt: "Eu quero este."
      },
      {
        speaker: "b",
        name: "Dad",
        en: "How much is it?",
        pt: "Quanto custa?"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "It's ten dollars.",
        pt: "Custa dez dólares."
      },
      {
        speaker: "b",
        name: "Dad",
        en: "Okay. Let's go!",
        pt: "Tá bom. Vamos!"
      }
    ],
    tip: {
      title: "Preço é “how much”",
      body: "“Quanto custa?” é “How much is it?” — “how many” é pra contar coisas, não pra preço."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Quanto custa o brinquedo?",
        options: [
          "Vinte dólares",
          "Dois dólares",
          "Dez dólares",
          "Cinco dólares"
        ],
        answerIndex: 2
      },
      {
        type: "gap",
        sentenceEn: "How ___ is it?",
        options: [
          "color",
          "much",
          "many",
          "old"
        ],
        answerIndex: 1,
        pt: "Quanto custa?"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Eu quero este.",
        words: [
          "one",
          "this",
          "want",
          "I",
          "dollars"
        ],
        answerEn: "I want this one.",
        alternatives: [
          "i want this one"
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
        phraseEn: "It's ten dollars.",
        pt: "Custa dez dólares.",
        alternatives: [
          "its ten dollars",
          "it is ten dollars",
          "its 10 dollars",
          "it is 10 dollars"
        ]
      }
    ],
    production: {
      promptPt: "Na loja, diga o que você quer e pergunte o preço.",
      checklist: [
        {
          id: "c1",
          labelPt: "Disse “I want this one”",
          anyOf: [
            "i want this one"
          ]
        },
        {
          id: "c2",
          labelPt: "Perguntou “How much is it?”",
          anyOf: [
            "how much is it"
          ]
        },
        {
          id: "c3",
          labelPt: "Apontou o item ou citou o preço",
          anyOf: [
            "this one",
            "toy",
            "ball",
            "dollars"
          ]
        }
      ],
      exampleEn: "I want this one. How much is it?"
    }
  },
  {
    id: "kids-19",
    title: "Esconde-esconde",
    track: "kids",
    level: "A1",
    stage: 5,
    order: 19,
    theme: "Brincadeira e turnos",
    chunks: [
      {
        id: "k19-a",
        text: "Ready or not?",
        pt: "Pronto ou não?",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      },
      {
        id: "k19-b",
        text: "I can see you!",
        pt: "Estou vendo você!",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      },
      {
        id: "k19-c",
        text: "My turn!",
        pt: "Minha vez!",
        reappearsIn: [
          "kids-20",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Leo",
        en: "Ready or not?",
        pt: "Pronto ou não?"
      },
      {
        speaker: "b",
        name: "Mia",
        en: "I can't find you!",
        pt: "Não consigo te achar!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Look under the table.",
        pt: "Olha embaixo da mesa."
      },
      {
        speaker: "b",
        name: "Mia",
        en: "I can see you!",
        pt: "Estou vendo você!"
      },
      {
        speaker: "a",
        name: "Leo",
        en: "Good job! My turn!",
        pt: "Muito bem! Minha vez!"
      }
    ],
    tip: {
      title: "“Can” também é conseguir",
      body: "“I can see you” é “consigo te ver”. É o mesmo “can” de “Can I play?”, só muda a ordem."
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "Onde o Leo estava escondido?",
        options: [
          "Atrás da porta",
          "Embaixo da mesa",
          "Embaixo da cama",
          "No quarto"
        ],
        answerIndex: 1
      },
      {
        type: "gap",
        sentenceEn: "I can ___ you!",
        options: [
          "see",
          "look",
          "watch at",
          "finds"
        ],
        answerIndex: 0,
        pt: "Estou vendo você!"
      },
      {
        type: "wordbank",
        promptPt: "Monte: Minha vez!",
        words: [
          "turn",
          "My",
          "ready",
          "see"
        ],
        answerEn: "My turn!",
        alternatives: [
          "my turn"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "Ready or not?",
        alternatives: [
          "ready or not"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I can see you!",
        pt: "Estou vendo você!",
        alternatives: [
          "i can see you"
        ]
      }
    ],
    production: {
      promptPt: "Brinque de esconde-esconde: pergunte se está pronto e diga que achou.",
      checklist: [
        {
          id: "c1",
          labelPt: "Perguntou “Ready or not?”",
          anyOf: [
            "ready or not"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “I can see you!”",
          anyOf: [
            "i can see you"
          ]
        },
        {
          id: "c3",
          labelPt: "Disse “My turn!”",
          anyOf: [
            "my turn"
          ]
        }
      ],
      exampleEn: "Ready or not? I can see you! My turn!"
    }
  },
  {
    id: "kids-20",
    title: "Festa na escola",
    track: "kids",
    level: "A1",
    stage: 5,
    order: 20,
    theme: "Celebração e revisão",
    chunks: [
      {
        id: "k20-a",
        text: "We did it!",
        pt: "A gente conseguiu!",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      },
      {
        id: "k20-b",
        text: "See you soon",
        pt: "Até logo",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      },
      {
        id: "k20-c",
        text: "I can speak English!",
        pt: "Eu consigo falar inglês!",
        reappearsIn: [
          "revisao",
          "revisao"
        ]
      }
    ],
    dialogue: [
      {
        speaker: "a",
        name: "Ana",
        en: "We did it!",
        pt: "A gente conseguiu!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "I can speak English!",
        pt: "Eu consigo falar inglês!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "Do you want to play?",
        pt: "Você quer brincar?"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "Yes, I do! Let's go!",
        pt: "Sim, quero! Vamos!"
      },
      {
        speaker: "a",
        name: "Ana",
        en: "See you soon, Leo!",
        pt: "Até logo, Leo!"
      },
      {
        speaker: "b",
        name: "Leo",
        en: "See you tomorrow!",
        pt: "Até amanhã!"
      }
    ],
    tip: {
      title: "Você já fala!",
      body: "“I can speak English!” junta tudo: o “can” de conseguir com o que você aprendeu. Fala sem medo!"
    },
    exercises: [
      {
        type: "comprehension",
        questionPt: "O que o Leo comemora?",
        options: [
          "Que consegue falar inglês",
          "Que ganhou um brinquedo",
          "Que fez aniversário",
          "Que achou o gato"
        ],
        answerIndex: 0
      },
      {
        type: "gap",
        sentenceEn: "I can ___ English!",
        options: [
          "talk in",
          "say with",
          "speaks",
          "speak"
        ],
        answerIndex: 3,
        pt: "Eu consigo falar inglês!"
      },
      {
        type: "wordbank",
        promptPt: "Monte: A gente conseguiu!",
        words: [
          "it",
          "did",
          "We",
          "soon",
          "see"
        ],
        answerEn: "We did it!",
        alternatives: [
          "we did it"
        ]
      },
      {
        type: "listenWrite",
        phraseEn: "See you soon.",
        alternatives: [
          "see you soon"
        ]
      },
      {
        type: "speaking",
        phraseEn: "I can speak English!",
        pt: "Eu consigo falar inglês!",
        alternatives: [
          "i can speak english"
        ]
      }
    ],
    production: {
      promptPt: "Comemore com um amigo e se despeça até logo.",
      checklist: [
        {
          id: "c1",
          labelPt: "Comemorou com “We did it!”",
          anyOf: [
            "we did it"
          ]
        },
        {
          id: "c2",
          labelPt: "Disse “I can speak English!”",
          anyOf: [
            "i can speak english"
          ]
        },
        {
          id: "c3",
          labelPt: "Despediu com “See you soon”",
          anyOf: [
            "see you soon",
            "see you tomorrow"
          ]
        }
      ],
      exampleEn: "We did it! I can speak English! See you soon!"
    }
  }
];
