import type { LessonV2 } from '../../types';

// Lição-semente (do simulador aprovado). A frente de conteúdo substitui pelas 20 lições.
export const lessons: LessonV2[] = [
  {
    id: 'seniors-a1-01',
    title: 'Na farmácia',
    track: 'seniors',
    level: 'A1',
    stage: 1,
    order: 1,
    theme: 'Saúde e farmácia',
    chunks: [
      { id: 'seniors-c-i-need-my-medicine', text: 'I need my medicine', pt: 'Preciso do meu remédio', reappearsIn: [] },
      { id: 'seniors-c-can-you-help-me', text: 'Can you help me?', pt: 'Você pode me ajudar?', reappearsIn: [] },
      { id: 'seniors-c-twice-a-day', text: 'Twice a day', pt: 'Duas vezes ao dia', reappearsIn: [] },
    ],
    dialogue: [
      { speaker: 'b', name: 'Dona Rosa', en: 'Hello. I need my medicine, please.', pt: 'Olá. Preciso do meu remédio, por favor.' },
      { speaker: 'a', name: 'Farmacêutico', en: 'Of course. One moment.', pt: 'Claro. Um momento.' },
      { speaker: 'b', name: 'Dona Rosa', en: "Can you help me? I can't read this.", pt: 'Você pode me ajudar? Não consigo ler isto.' },
      { speaker: 'a', name: 'Farmacêutico', en: 'Take it twice a day.', pt: 'Tome duas vezes ao dia.' },
      { speaker: 'b', name: 'Dona Rosa', en: 'Thank you very much.', pt: 'Muito obrigada.' },
    ],
    tip: {
      title: 'Twice a day',
      body: '"Twice a day" é duas vezes ao dia. "Two times" até entendem, mas na farmácia o jeito certo é "twice".',
    },
    exercises: [
      {
        type: 'comprehension',
        questionPt: 'Quantas vezes ao dia a dona Rosa deve tomar o remédio?',
        options: ['Duas vezes', 'Uma vez', 'Três vezes', 'Quatro vezes'],
        answerIndex: 0,
      },
      {
        type: 'gap',
        sentenceEn: 'Take it ___ a day.',
        options: ['twice', 'two', 'double', 'second'],
        answerIndex: 0,
        pt: 'Tome duas vezes ao dia.',
      },
      {
        type: 'wordbank',
        promptPt: 'Monte a frase: "Preciso do meu remédio."',
        words: ['medicine', 'I', 'my', 'need', 'your'],
        answerEn: 'I need my medicine',
        alternatives: ['I need my medicine, please'],
      },
      { type: 'listenWrite', phraseEn: 'Can you help me?', alternatives: ['Can you help me'] },
      {
        type: 'speaking',
        phraseEn: "I can't read this.",
        pt: 'Não consigo ler isto.',
        alternatives: ['I cannot read this', 'I can not read this', "I can't read this"],
      },
    ],
    production: {
      promptPt: 'Agora a senhora / o senhor: na farmácia, peça o seu remédio e peça ajuda. Escreva (ou fale) em inglês.',
      checklist: [
        { id: 'remedio', labelPt: 'Pediu o remédio: "I need my medicine"', anyOf: ['i need my medicine', 'i need medicine', 'my medicine please'] },
        { id: 'ajuda', labelPt: 'Pediu ajuda: "Can you help me?"', anyOf: ['can you help me', 'help me please'] },
      ],
      exampleEn: 'Hello. I need my medicine, please. Can you help me?',
    },
  },
];
