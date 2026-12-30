import type { LessonV2 } from '../../types';

// Lição-semente (do simulador aprovado). A frente de conteúdo substitui pelas 20 lições.
export const lessons: LessonV2[] = [
  {
    id: 'adults-a1-01',
    title: 'Pedir um lanche',
    track: 'adults',
    level: 'A1',
    stage: 1,
    order: 1,
    theme: 'Comida e restaurante',
    chunks: [
      { id: 'adults-c-id-like', text: "I'd like...", pt: 'Eu queria... (educado)', reappearsIn: [] },
      { id: 'adults-c-can-i-have', text: 'Can I have...?', pt: 'Você pode me trazer...?', reappearsIn: [] },
      { id: 'adults-c-how-much', text: 'How much is it?', pt: 'Quanto custa?', reappearsIn: [] },
    ],
    dialogue: [
      { speaker: 'a', name: 'Atendente', en: 'Hi! What would you like?', pt: 'Oi! O que você vai querer?' },
      { speaker: 'b', name: 'Você', en: "I'd like a cheese sandwich, please.", pt: 'Eu queria um sanduíche de queijo, por favor.' },
      { speaker: 'a', name: 'Atendente', en: 'Anything to drink?', pt: 'Algo pra beber?' },
      { speaker: 'b', name: 'Você', en: 'Can I have an orange juice?', pt: 'Você pode me trazer um suco de laranja?' },
      { speaker: 'b', name: 'Você', en: 'How much is it?', pt: 'Quanto custa?' },
      { speaker: 'a', name: 'Atendente', en: 'Twelve dollars.', pt: 'Doze dólares.' },
    ],
    tip: {
      title: "I'd like, não I want",
      body: '"I\'d like" é o "eu queria" educado. "I want" soa como ordem de criança — em restaurante, sempre "I\'d like".',
    },
    exercises: [
      {
        type: 'comprehension',
        questionPt: 'O que a pessoa pediu pra beber?',
        options: ['Um suco de laranja', 'Um café', 'Uma água', 'Um refrigerante'],
        answerIndex: 0,
      },
      {
        type: 'gap',
        sentenceEn: '___ like a cheese sandwich, please.',
        options: ["I'd", 'I am', 'I do', 'I have'],
        answerIndex: 0,
        pt: 'Eu queria um sanduíche de queijo, por favor.',
      },
      {
        type: 'wordbank',
        promptPt: 'Monte a frase: "Você pode me trazer um suco de laranja?"',
        words: ['juice', 'Can', 'orange', 'have', 'an', 'I', 'the'],
        answerEn: 'Can I have an orange juice',
        alternatives: ['Can I have an orange juice, please', 'Can I have orange juice'],
      },
      { type: 'listenWrite', phraseEn: 'How much is it?', alternatives: ['How much is it'] },
      {
        type: 'speaking',
        phraseEn: "I'd like a cheese sandwich, please.",
        pt: 'Eu queria um sanduíche de queijo, por favor.',
        alternatives: [
          "I'd like a cheese sandwich",
          'I would like a cheese sandwich, please',
          'I would like a cheese sandwich',
        ],
      },
    ],
    production: {
      promptPt: 'Agora você: peça um café e pergunte o preço. Escreva (ou fale) em inglês.',
      checklist: [
        { id: 'pediu', labelPt: 'Pediu com "I\'d like..." ou "Can I have...?"', anyOf: ["i'd like", 'i would like', 'can i have'] },
        { id: 'cafe', labelPt: 'Pediu o café (coffee)', anyOf: ['coffee'] },
        { id: 'preco', labelPt: 'Perguntou o preço: "How much is it?"', anyOf: ['how much is it', 'how much'] },
      ],
      exampleEn: "I'd like a coffee, please. How much is it?",
    },
  },
];
