// Comparação tolerante de respostas (voz e digitação), com trava de negação:
// frase com negação NUNCA é aceita sem a negação (e vice-versa), e a
// contenção usa fronteira de palavra ("can" dentro de "candy" não conta).

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am',
  "it's": 'it is',
  "you're": 'you are',
  "she's": 'she is',
  "he's": 'he is',
  "what's": 'what is',
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'can not',
  cannot: 'can not',
  "isn't": 'is not',
  "aren't": 'are not',
  "won't": 'will not',
  "wouldn't": 'would not',
  "couldn't": 'could not',
  "shouldn't": 'should not',
  "haven't": 'have not',
  "hasn't": 'has not',
  "let's": 'let us',
  "that's": 'that is',
  "we're": 'we are',
  "they're": 'they are',
  "i'll": 'i will',
  "you'll": 'you will',
  "i'd": 'i would',
  "i've": 'i have',
  // formas sem apóstrofo (digitação no celular e anyOf do conteúdo)
  cant: 'can not',
  dont: 'do not',
  doesnt: 'does not',
  didnt: 'did not',
  isnt: 'is not',
  arent: 'are not',
  wont: 'will not',
  wouldnt: 'would not',
  couldnt: 'could not',
  shouldnt: 'should not',
  havent: 'have not',
  hasnt: 'has not',
  lets: 'let us',
  thats: 'that is',
  im: 'i am',
  youre: 'you are',
  shes: 'she is',
  hes: 'he is',
  whats: 'what is',
  ill: 'i will',
  youll: 'you will',
  ive: 'i have',
};

export function normalize(text: string) {
  let t = (text ?? '').toLowerCase().replace(/[’`]/g, "'").replace(/\bid like\b/g, 'i would like');
  for (const [k, v] of Object.entries(CONTRACTIONS)) {
    t = t.replace(new RegExp(`\\b${k}\\b`, 'g'), v);
  }
  return t
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const wordsOf = (text: string) => normalize(text).split(' ').filter(Boolean);

const NEGATIONS = new Set(['not', 'never', 'no', 'none', 'nothing', 'nobody', 'nowhere', 'neither', 'nor']);
export const negationCount = (text: string) => wordsOf(text).filter((w) => NEGATIONS.has(w)).length;
export const hasNegation = (text: string) => negationCount(text) > 0;

/** Trava de negação: mesmo número de negações do alvo, senão o sentido inverte. */
export function negationOk(input: string, target: string) {
  return negationCount(input) === negationCount(target);
}

/** Contém a frase com fronteira de palavra dos dois lados. */
export function containsPhrase(haystack: string, phrase: string) {
  const h = ` ${normalize(haystack)} `;
  const p = normalize(phrase);
  return p.length > 0 && h.includes(` ${p} `);
}

function editDistance(a: string, b: string) {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

const typoMatch = (a: string, b: string) =>
  a === b || (!NEGATIONS.has(b) && b.length >= 5 && editDistance(a, b) <= 1);

const spokenMatch = (a: string, b: string) =>
  typoMatch(a, b) || (!NEGATIONS.has(b) && b.length >= 4 && a.startsWith(b) && a.length - b.length <= 2);

/**
 * Fala: aceita se contém a frase-alvo (fronteira de palavra) ou se ≥ 80%
 * das palavras aparecem em ordem — sempre com a trava de negação.
 */
export function speechMatches(transcripts: string[], target: string) {
  const goal = wordsOf(target);
  if (!goal.length) return false;
  return transcripts.some((raw) => {
    if (!negationOk(raw, target)) return false;
    if (containsPhrase(raw, target)) return true;
    const words = wordsOf(raw);
    let i = 0;
    let hits = 0;
    for (const g of goal) {
      const found = words.slice(i).findIndex((w) => spokenMatch(w, g));
      if (found >= 0) {
        hits++;
        i += found + 1;
      } else if (NEGATIONS.has(g)) {
        return false;
      }
    }
    return hits / goal.length >= 0.8;
  });
}

export function speechMatchesAny(transcripts: string[], targets: string[]) {
  return targets.some((t) => speechMatches(transcripts, t));
}

/** Digitação: todas as palavras, perdoa pontuação/maiúsculas/1 letra trocada. */
export function typedMatches(typed: string, target: string) {
  if (!negationOk(typed, target)) return false;
  const a = wordsOf(typed);
  const b = wordsOf(target);
  return a.length === b.length && a.every((w, i) => typoMatch(w, b[i]));
}

export function typedMatchesAny(typed: string, targets: string[]) {
  return targets.some((t) => typedMatches(typed, t));
}

export interface ChecklistResult {
  id: string;
  labelPt: string;
  done: boolean;
}

/** Produção guiada: item cumprido se alguma forma aceita aparece com fronteira de palavra. */
export function checkProduction(
  input: string,
  checklist: Array<{ id: string; labelPt: string; anyOf: string[] }>,
): ChecklistResult[] {
  return checklist.map((c) => ({
    id: c.id,
    labelPt: c.labelPt,
    done: c.anyOf.some((form) => containsPhrase(input, form)),
  }));
}
