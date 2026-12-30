import type { LessonV2 } from '../../types';

// Lição-semente (do simulador aprovado). A frente de conteúdo substitui pelas 20 lições.
export const lessons: LessonV2[] = [
  {
    id: 'teens-a1-01',
    title: 'A música nova',
    track: 'teens',
    level: 'A1',
    stage: 1,
    order: 1,
    theme: 'Música e amigos',
    chunks: [
      { id: 'teens-c-have-you-heard', text: 'Have you heard...?', pt: 'Você já ouviu...?', reappearsIn: [] },
      { id: 'teens-c-its-so-good', text: "It's so good!", pt: 'É muito boa!', reappearsIn: [] },
      { id: 'teens-c-send-me-the-link', text: 'Send me the link', pt: 'Me manda o link', reappearsIn: [] },
    ],
    dialogue: [
      { speaker: 'a', name: 'Mia', en: 'Have you heard the new song?', pt: 'Você já ouviu a música nova?' },
      { speaker: 'b', name: 'Leo', en: 'Not yet. Is it good?', pt: 'Ainda não. É boa?' },
      { speaker: 'a', name: 'Mia', en: "It's so good!", pt: 'É muito boa!' },
      { speaker: 'b', name: 'Leo', en: 'Send me the link, please.', pt: 'Me manda o link, por favor.' },
      { speaker: 'a', name: 'Mia', en: 'Sure! Check your phone.', pt: 'Claro! Olha seu celular.' },
    ],
    tip: {
      title: 'Send me, sem "for"',
      body: 'É "send me the link", nunca "send for me". Em inglês o "me" já diz pra quem é — não precisa do "for".',
    },
    exercises: [
      {
        type: 'comprehension',
        questionPt: 'O que o Leo pede pra Mia?',
        options: ['O link da música', 'O celular dela', 'Um ingresso pro show', 'O fone de ouvido'],
        answerIndex: 0,
      },
      {
        type: 'gap',
        sentenceEn: 'Have you ___ the new song?',
        options: ['heard', 'hear', 'hearing', 'hears'],
        answerIndex: 0,
        pt: 'Você já ouviu a música nova?',
      },
      {
        type: 'wordbank',
        promptPt: 'Monte a frase: "Me manda o link."',
        words: ['link', 'Send', 'the', 'me', 'for'],
        answerEn: 'Send me the link',
        alternatives: ['Send me the link, please', 'Please send me the link'],
      },
      { type: 'listenWrite', phraseEn: "It's so good!", alternatives: ['It is so good', "It's so good"] },
      {
        type: 'speaking',
        phraseEn: 'Have you heard the new song?',
        pt: 'Você já ouviu a música nova?',
        alternatives: ['Have you heard the new song'],
      },
    ],
    production: {
      promptPt: 'Conte pra um amigo sobre uma música e peça o link dela. Escreva (ou fale) em inglês.',
      checklist: [
        { id: 'perguntou', labelPt: 'Perguntou com "Have you heard...?"', anyOf: ['have you heard'] },
        { id: 'musica', labelPt: 'Falou da música (song, music...)', anyOf: ['song', 'music', 'album', 'band'] },
        { id: 'pediu', labelPt: 'Pediu com "Send me the link"', anyOf: ['send me the link', 'send me it', 'send the link'] },
      ],
      exampleEn: "Have you heard the new song? It's so good! Send me the link!",
    },
  },
];
