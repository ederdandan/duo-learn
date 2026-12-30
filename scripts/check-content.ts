// Valida o conteúdo no build: `npm run check:content` (build falha se violar)
// - Banco antigo: 120 perguntas/trilha (kids/adults/seniors), ids únicos, opções coerentes
// - Conteúdo v2: contagem por trilha, ids únicos, chunks=3, exercícios=5 na ordem,
//   answerIndex válido, wordbank contém a resposta, checklist não vazio,
//   negação do alvo presente nas alternativas, diálogo 4–6 falas
// - Missões: toda missão do pool é viável em algum contexto realista e
//   nenhuma missão inviável é sorteada (revisão só com item vencido etc.)
import { tracks } from '../src/data/curriculum';
import { allLessonsV2, lessonsV2 } from '../src/data/v2';
import type { Exercise, Track } from '../src/types';
import { hasNegation, normalize, wordsOf } from '../src/lib/validation';
import { QUEST_POOL, pickQuests, questFeasible, type QuestContext } from '../src/lib/quests';
import { newProfile } from '../src/lib/rules';

const errors: string[] = [];
const allIds = new Set<string>();

function answerKey(e: Exercise) {
  switch (e.type) {
    case 'multiple-choice':
      return e.options.find((o) => o.correct)?.text ?? '';
    case 'fill-blank':
      return `${e.sentenceParts[0]} ${e.correctWord} ${e.sentenceParts[1]}`;
    case 'word-bank':
      return e.sentence;
    case 'speaking':
      return e.targetPhrase;
    case 'listening':
      return e.phrase;
    case 'listen-choose':
      return e.options.find((o) => o.correct)?.text ?? '';
    case 'translate':
      return e.sentence;
    case 'match-pairs':
      return e.pairs.map((p) => p.join('=')).join('|');
  }
}

// ---------- Banco antigo (360) ----------
for (const [group, units] of Object.entries(tracks)) {
  const seen = new Map<string, string>();
  let count = 0;
  for (const u of units) {
    for (const l of u.levels) {
      if (allIds.has(l.id)) errors.push(`${l.id}: id de lição repetido`);
      allIds.add(l.id);
      for (const e of l.exercises) {
        count++;
        if (allIds.has(e.id)) errors.push(`${e.id}: id repetido`);
        allIds.add(e.id);
        const key = `${e.type}:${normalize(answerKey(e))}`;
        if (seen.has(key)) errors.push(`${e.id}: repete ${seen.get(key)} (${key})`);
        seen.set(key, e.id);
        if (e.type === 'multiple-choice' || e.type === 'listen-choose') {
          const correct = e.options.filter((o) => o.correct).length;
          if (correct !== 1) errors.push(`${e.id}: precisa de exatamente 1 opção correta`);
          if (new Set(e.options.map((o) => o.text)).size !== e.options.length) errors.push(`${e.id}: opções repetidas`);
        }
        if (e.type === 'fill-blank') {
          if (!e.options.includes(e.correctWord)) errors.push(`${e.id}: resposta fora das opções`);
          if (new Set(e.options).size !== e.options.length) errors.push(`${e.id}: opções repetidas`);
        }
        if (e.type === 'match-pairs') {
          if (e.pairs.length < 3) errors.push(`${e.id}: poucos pares`);
          if (new Set(e.pairs.map((p) => normalize(p[0]))).size !== e.pairs.length) errors.push(`${e.id}: inglês repetido`);
          if (new Set(e.pairs.map((p) => normalize(p[1]))).size !== e.pairs.length) errors.push(`${e.id}: português repetido`);
        }
        if (e.type === 'word-bank') {
          const pool = [...e.words];
          for (const w of e.sentence.split(' ')) {
            const i = pool.indexOf(w);
            if (i < 0) errors.push(`${e.id}: falta a palavra "${w}" no banco`);
            else pool.splice(i, 1);
          }
        }
        // Negação forte do alvo (not/never) não pode sumir nas alternativas.
        // ("Long time no see" → "It's been a long time" é expressão idiomática válida.)
        if (e.type === 'translate' && /\b(not|never)\b/.test(normalize(e.sentence))) {
          for (const alt of e.accept ?? []) {
            if (!hasNegation(alt)) errors.push(`${e.id}: alternativa sem a negação do alvo: "${alt}"`);
          }
        }
      }
    }
  }
  console.log(`banco ${group}: ${count} perguntas, ${units.length} etapas`);
  if (group !== 'teens' && count !== 120) errors.push(`banco ${group}: tem ${count} perguntas (esperado 120)`);
  if (group === 'teens' && count !== 0) errors.push(`banco teens: esperado 0 (trilha nova), tem ${count}`);
}

// ---------- Conteúdo v2 ----------
const EXPECTED_ORDER = ['comprehension', 'gap', 'wordbank', 'listenWrite', 'speaking'];
const chunkIds = new Set<string>();

for (const track of Object.keys(lessonsV2) as Track[]) {
  const lessons = lessonsV2[track];
  console.log(`v2 ${track}: ${lessons.length} lição(ões) A1`);
  if (lessons.length < 1) errors.push(`v2 ${track}: nenhuma lição`);
  const orders = new Set<number>();
  for (const lesson of lessons) {
    const at = `v2 ${lesson.id}`;
    if (allIds.has(lesson.id)) errors.push(`${at}: id repetido`);
    allIds.add(lesson.id);
    if (lesson.track !== track) errors.push(`${at}: track "${lesson.track}" diferente do arquivo "${track}"`);
    if (lesson.level !== 'A1') errors.push(`${at}: level deve ser A1 na v2.0`);
    if (!lesson.title.trim() || !lesson.theme.trim()) errors.push(`${at}: título/tema vazio`);
    if (orders.has(lesson.order)) errors.push(`${at}: order ${lesson.order} repetido na trilha`);
    orders.add(lesson.order);
    if (lesson.chunks.length !== 3) errors.push(`${at}: chunks=${lesson.chunks.length} (esperado 3)`);
    for (const c of lesson.chunks) {
      if (chunkIds.has(c.id)) errors.push(`${at}: chunk ${c.id} repetido`);
      chunkIds.add(c.id);
      if (!c.text.trim() || !c.pt.trim()) errors.push(`${at}: chunk ${c.id} sem texto/tradução`);
      if (!Array.isArray(c.reappearsIn)) errors.push(`${at}: chunk ${c.id} sem reappearsIn`);
    }
    if (lesson.dialogue.length < 4 || lesson.dialogue.length > 6) {
      errors.push(`${at}: diálogo com ${lesson.dialogue.length} falas (esperado 4–6)`);
    }
    for (const line of lesson.dialogue) {
      if (!['a', 'b'].includes(line.speaker)) errors.push(`${at}: falante inválido "${line.speaker}"`);
      if (!line.name.trim() || !line.en.trim() || !line.pt.trim()) errors.push(`${at}: fala incompleta de ${line.name}`);
    }
    if (!lesson.tip.title.trim() || !lesson.tip.body.trim()) errors.push(`${at}: micro-dica vazia`);
    if (lesson.exercises.length !== 5) errors.push(`${at}: exercícios=${lesson.exercises.length} (esperado 5)`);
    lesson.exercises.forEach((e, i) => {
      const eat = `${at} ex${i + 1} (${e.type})`;
      if (e.type !== EXPECTED_ORDER[i]) errors.push(`${eat}: ordem errada, esperado ${EXPECTED_ORDER[i]}`);
      if (e.type === 'comprehension' || e.type === 'gap') {
        if (e.options.length < 3) errors.push(`${eat}: poucas opções`);
        if (e.answerIndex < 0 || e.answerIndex >= e.options.length) errors.push(`${eat}: answerIndex ${e.answerIndex} inválido`);
        if (new Set(e.options.map(normalize)).size !== e.options.length) errors.push(`${eat}: opções repetidas`);
      }
      if (e.type === 'comprehension' && e.options.length !== 4) errors.push(`${eat}: compreensão precisa de 4 opções`);
      if (e.type === 'gap' && !e.sentenceEn.includes('___')) errors.push(`${eat}: sentenceEn sem ___`);
      if (e.type === 'wordbank') {
        const pool = e.words.flatMap(wordsOf);
        for (const w of wordsOf(e.answerEn)) {
          const i2 = pool.indexOf(w);
          if (i2 < 0) errors.push(`${eat}: wordbank não contém "${w}" da resposta`);
          else pool.splice(i2, 1);
        }
        if (hasNegation(e.answerEn)) {
          for (const alt of e.alternatives) {
            if (!hasNegation(alt)) errors.push(`${eat}: alternativa sem a negação do alvo: "${alt}"`);
          }
        }
      }
      if (e.type === 'listenWrite' || e.type === 'speaking') {
        if (!e.phraseEn.trim()) errors.push(`${eat}: phraseEn vazia`);
        if (hasNegation(e.phraseEn)) {
          if (e.alternatives.length === 0) errors.push(`${eat}: alvo com negação precisa de alternativas com negação`);
          for (const alt of e.alternatives) {
            if (!hasNegation(alt)) errors.push(`${eat}: alternativa sem a negação do alvo: "${alt}"`);
          }
        }
      }
    });
    if (!lesson.production.promptPt.trim()) errors.push(`${at}: produção sem enunciado`);
    if (!lesson.production.exampleEn.trim()) errors.push(`${at}: produção sem exemplo`);
    if (lesson.production.checklist.length === 0) errors.push(`${at}: checklist de produção vazio`);
    const checkIds = new Set<string>();
    for (const c of lesson.production.checklist) {
      if (checkIds.has(c.id)) errors.push(`${at}: checklist ${c.id} repetido`);
      checkIds.add(c.id);
      if (!c.labelPt.trim()) errors.push(`${at}: checklist ${c.id} sem rótulo`);
      if (!c.anyOf.length || c.anyOf.some((f) => !f.trim())) errors.push(`${at}: checklist ${c.id} sem formas aceitas`);
    }
  }
}
// reappearsIn precisa apontar para lição existente (quando preenchido)
const lessonIds = new Set(allLessonsV2.map((l) => l.id));
for (const lesson of allLessonsV2) {
  for (const c of lesson.chunks) {
    for (const target of c.reappearsIn) {
      if (target !== 'revisao' && !lessonIds.has(target)) errors.push(`v2 ${lesson.id}: chunk ${c.id} reaparece em lição inexistente "${target}"`);
    }
  }
}

// ---------- Missões viáveis ----------
const richContext: QuestContext = {
  dueReviews: 5,
  lessonsLeft: 20,
  xpAvailableToday: 500,
  hasSpeaking: true,
  hasListening: true,
  hasPairs: true,
};
for (const q of QUEST_POOL) {
  if (!questFeasible(q, richContext)) errors.push(`missão ${q.id}: inviável até no melhor contexto`);
}
// Contextos pobres: nada inviável pode ser sorteado.
const poorContexts: Array<[string, QuestContext]> = [
  ['sem revisão vencida', { ...richContext, dueReviews: 0, hasPairs: false }],
  ['trilha terminada', { dueReviews: 0, lessonsLeft: 0, xpAvailableToday: 31, hasSpeaking: true, hasListening: true, hasPairs: false }],
  ['quase sem XP', { dueReviews: 0, lessonsLeft: 1, xpAvailableToday: 25, hasSpeaking: true, hasListening: true, hasPairs: false }],
];
for (const [name, ctx] of poorContexts) {
  for (let day = 1; day <= 28; day++) {
    const p = newProfile('Teste', '🙂', 'adults');
    const picked = pickQuests(p, `2027-01-${String(day).padStart(2, '0')}`, ctx);
    for (const id of picked) {
      const q = QUEST_POOL.find((x) => x.id === id)!;
      if (!questFeasible(q, ctx)) errors.push(`missão ${id} sorteada inviável no contexto "${name}"`);
    }
  }
}
console.log(`missões: ${QUEST_POOL.length} no pool, viabilidade conferida`);

if (errors.length) {
  console.error(`\n${errors.length} problema(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('\nConteúdo OK ✔');
