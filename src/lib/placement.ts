// Nivelamento curto (8 itens, sem punição: não gasta coração nem tira XP).
// Resultado: sugere por onde começar e libera as primeiras lições para quem
// já sabe o básico — sem prometer nível que o conteúdo ainda não tem.

export interface PlacementItem {
  questionPt: string;
  options: string[];
  answerIndex: number;
}

export const PLACEMENT_ITEMS: PlacementItem[] = [
  { questionPt: 'Como se diz "obrigado"?', options: ['Thank you', 'Please', 'Sorry', 'Hello'], answerIndex: 0 },
  { questionPt: 'Complete: "I ___ from Brazil."', options: ['am', 'is', 'are', 'be'], answerIndex: 0 },
  { questionPt: 'O que significa "How much is it?"', options: ['Quanto custa?', 'Que horas são?', 'Onde fica?', 'Como você está?'], answerIndex: 0 },
  { questionPt: 'Complete: "She ___ like coffee." (ela não gosta)', options: ["doesn't", "don't", "isn't", 'not'], answerIndex: 0 },
  { questionPt: 'Como pedir educadamente?', options: ["I'd like water, please.", 'I want water now.', 'Give water me.', 'Water, quick!'], answerIndex: 0 },
  { questionPt: 'Complete: "Yesterday I ___ to school."', options: ['went', 'go', 'goes', 'going'], answerIndex: 0 },
  { questionPt: 'O que significa "I can\'t hear you"?', options: ['Não consigo te ouvir', 'Consigo te ouvir', 'Não quero te ouvir', 'Posso te ouvir?'], answerIndex: 0 },
  { questionPt: 'Complete: "I stayed home ___ I was sick."', options: ['because', 'but', 'so', 'or'], answerIndex: 0 },
];

export interface PlacementResult {
  score: number;
  total: number;
  /** Até que ordem de lição libera (0 = começa da primeira). */
  unlockedThrough: number;
  messagePt: string;
}

export function placementResult(answers: number[], lessonsTotal: number): PlacementResult {
  const score = PLACEMENT_ITEMS.reduce((n, item, i) => n + (answers[i] === item.answerIndex ? 1 : 0), 0);
  const total = PLACEMENT_ITEMS.length;
  // Libera no máximo metade do caminho: o resto é conteúdo novo de verdade.
  const cap = Math.max(0, Math.floor(lessonsTotal / 2));
  const unlockedThrough = score >= 7 ? Math.min(cap, 6) : score >= 5 ? Math.min(cap, 3) : score >= 3 ? Math.min(cap, 1) : 0;
  const messagePt =
    score >= 7
      ? 'Você já sabe bastante do básico! Liberamos as primeiras lições — comece onde quiser. O nível A2 ainda está em produção; enquanto isso, o A1 reforça sem travar.'
      : score >= 5
        ? 'Bom começo! Liberamos as primeiras lições para você não repetir o que já sabe.'
        : score >= 3
          ? 'Você já conhece algumas coisas. Comece pela primeira lição, vai ser rápido.'
          : 'Perfeito para começar do zero: a primeira lição foi feita para você.';
  return { score, total, unlockedThrough, messagePt };
}
