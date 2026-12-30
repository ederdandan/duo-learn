import type { LessonV2 } from '../../types';

// Lição-semente (do simulador aprovado) para desenvolver o app.
// A frente de conteúdo substitui este arquivo pelas 20 lições da trilha.
export const lessons: LessonV2[] = [
  {
    id: 'kids-a1-01',
    title: 'Um amigo na escola',
    track: 'kids',
    level: 'A1',
    stage: 1,
    order: 1,
    theme: 'Escola e brincadeira',
    chunks: [
      { id: 'kids-c-this-is-my', text: 'This is my...', pt: 'Este é o meu... / Esta é a minha...', reappearsIn: [] },
      { id: 'kids-c-can-i-play', text: 'Can I play?', pt: 'Posso brincar?', reappearsIn: [] },
      { id: 'kids-c-lets-go', text: "Let's go!", pt: 'Vamos!', reappearsIn: [] },
    ],
    dialogue: [
      { speaker: 'a', name: 'Ana', en: 'Hi! This is my dog.', pt: 'Oi! Este é o meu cachorro.' },
      { speaker: 'b', name: 'Leo', en: 'Wow! Can I play?', pt: 'Uau! Posso brincar?' },
      { speaker: 'a', name: 'Ana', en: "Yes! Let's go!", pt: 'Sim! Vamos!' },
      { speaker: 'b', name: 'Leo', en: 'I like your dog.', pt: 'Eu gosto do seu cachorro.' },
      { speaker: 'a', name: 'Ana', en: 'Thank you, Leo!', pt: 'Obrigada, Leo!' },
    ],
    tip: {
      title: 'Can I play?',
      body: '"Can I play?" é pedir pra entrar na brincadeira. "I can play" é outra coisa: "eu sei jogar". A ordem das palavras muda tudo!',
    },
    exercises: [
      {
        type: 'comprehension',
        questionPt: 'Quem a Ana apresentou pro Leo?',
        options: ['Um cachorro', 'Um gato', 'Um peixe', 'Um pássaro'],
        answerIndex: 0,
      },
      { type: 'gap', sentenceEn: '___ I play?', options: ['Can', 'I am', 'Do', 'Is'], answerIndex: 0, pt: 'Posso brincar?' },
      {
        type: 'wordbank',
        promptPt: 'Monte a frase: "Este é o meu cachorro."',
        words: ['dog', 'This', 'my', 'is', 'cat'],
        answerEn: 'This is my dog',
        alternatives: ['This is my dog.'],
      },
      { type: 'listenWrite', phraseEn: 'Can I play?', alternatives: ['Can I play'] },
      { type: 'speaking', phraseEn: "Let's go!", pt: 'Vamos!', alternatives: ['Let us go', "Let's go"] },
    ],
    production: {
      promptPt: 'Agora é sua vez: apresente o seu gato e pergunte se pode brincar. Escreva (ou fale) em inglês.',
      checklist: [
        { id: 'apresentou', labelPt: 'Apresentou com "This is my..."', anyOf: ['this is my'] },
        { id: 'animal', labelPt: 'Citou o animal (cat, dog...)', anyOf: ['cat', 'dog', 'bird', 'fish', 'rabbit'] },
        { id: 'convidou', labelPt: 'Perguntou "Can I play?" ou chamou "Let\'s go!"', anyOf: ['can i play', "let's go", 'let us go'] },
      ],
      exampleEn: 'This is my cat. Can I play?',
    },
  },
];
