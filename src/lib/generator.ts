import type { ChunkV2, ExerciseV2 } from '../types';
import { normalize } from './validation';

// Treino sob demanda: exercícios NOVOS por recombinação dos chunks já
// aprendidos, com moldes controlados (offline, sem IA). Nunca usa chunk
// que a pessoa ainda não aprendeu — a lista de entrada é a fronteira.

function seeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Texto do chunk sem reticências/pontuação final, para montar frase. */
export const chunkPhrase = (c: ChunkV2) => c.text.replace(/\.\.\.$/, '').replace(/[.!?]$/, '').trim();

const DISTRACTOR_WORDS = ['the', 'please', 'now', 'very', 'today', 'my', 'you', 'is'];

/**
 * Gera até 5 exercícios (um de cada molde) só com os chunks aprendidos.
 * `seed` varia a cada treino para não repetir idêntico. Sem chunk aprendido,
 * devolve [] — a tela explica que é só terminar a primeira lição.
 */
export function generateTraining(learned: ChunkV2[], seed: string): ExerciseV2[] {
  if (learned.length === 0) return [];
  const rand = seeded(seed);
  const picks = shuffle(learned, rand);
  const at = (i: number) => picks[i % picks.length];
  const out: ExerciseV2[] = [];

  // 1) Compreensão: o que significa este bloco? (distratores = outros chunks)
  {
    const c = at(0);
    const others = shuffle(
      learned.filter((x) => x.id !== c.id),
      rand,
    ).slice(0, 3);
    const options = shuffle([c.pt, ...others.map((o) => o.pt)], rand);
    // Com poucos chunks, completa com alternativas genéricas honestas.
    const fillers = ['Até logo!', 'Muito obrigado!', 'Com licença.', 'Boa noite!'];
    let f = 0;
    while (options.length < 4) options.push(fillers[f++ % fillers.length]);
    out.push({
      type: 'comprehension',
      questionPt: `O que significa "${c.text}"?`,
      options: options.slice(0, 4),
      answerIndex: options.indexOf(c.pt),
    });
  }

  // 2) Lacuna: some uma palavra do meio/fim do chunk.
  {
    const c = at(1);
    const words = chunkPhrase(c).split(' ');
    if (words.length >= 2) {
      const idx = words.length - 1;
      const answer = words[idx];
      const wrong = shuffle(
        [...learned.flatMap((x) => chunkPhrase(x).split(' ')), ...DISTRACTOR_WORDS].filter(
          (w) => normalize(w) !== normalize(answer),
        ),
        rand,
      )
        .filter((w, i, arr) => arr.findIndex((x) => normalize(x) === normalize(w)) === i)
        .slice(0, 3);
      const options = shuffle([answer, ...wrong], rand);
      out.push({
        type: 'gap',
        sentenceEn: `${words.slice(0, idx).join(' ')} ___`,
        options,
        answerIndex: options.indexOf(answer),
        pt: c.pt,
      });
    }
  }

  // 3) Montar a frase do chunk.
  {
    const c = at(2);
    const phrase = chunkPhrase(c);
    const words = phrase.split(' ');
    const extra = shuffle(
      DISTRACTOR_WORDS.filter((w) => !words.some((x) => normalize(x) === w)),
      rand,
    ).slice(0, 1);
    out.push({
      type: 'wordbank',
      promptPt: `Monte em inglês: "${c.pt}"`,
      words: shuffle([...words, ...extra], rand),
      answerEn: phrase,
      alternatives: [c.text],
    });
  }

  // 4) Ouvir e escrever o chunk.
  {
    const c = at(3);
    out.push({ type: 'listenWrite', phraseEn: chunkPhrase(c), alternatives: [c.text] });
  }

  // 5) Falar o chunk.
  {
    const c = at(4);
    out.push({ type: 'speaking', phraseEn: chunkPhrase(c), pt: c.pt, alternatives: [c.text] });
  }

  return out;
}
