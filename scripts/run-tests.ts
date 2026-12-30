// Testes de regra automatizados (node, sem framework): `npm test`
import assert from 'node:assert/strict';
import {
  checkProduction,
  containsPhrase,
  speechMatches,
  speechMatchesAny,
  typedMatches,
  typedMatchesAny,
} from '../src/lib/validation';
import { loadState, mergeStatesWithReport, parseState, preserveCorrupt, saveState } from '../src/store/storage';
import { newProfile, setMaxHearts, trainingXpFor, completeLesson } from '../src/lib/rules';
import { pickQuests, questFeasible, questsAfterAnswer, questsAfterLesson, QUEST_POOL } from '../src/lib/quests';
import { generateTraining } from '../src/lib/generator';
import { placementResult } from '../src/lib/placement';
import {
  DEFAULT_PREFS,
  FONT_STEPS,
  fontPx,
  normalizePrefs,
  resolveReduceMotion,
  resolveTheme,
} from '../src/lib/prefs';
import { chunksById, lessonsFor } from '../src/data/v2';
import {
  clampRate,
  dialoguePitch,
  friendlyVoiceName,
  pickDialogueVoices,
  pickVoice,
  prepareSpokenText,
  rankVoices,
  scoreVoice,
  splitSpokenChunks,
  SLOW_RATE_FACTOR,
  voiceTier,
  type VoiceLike,
} from '../src/lib/speech';
import type { AppState } from '../src/types';

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed++;
    console.log(`✔ ${name}`);
  } catch (err) {
    console.error(`✘ ${name}\n  ${(err as Error).message}`);
    process.exitCode = 1;
  }
}

// ---------- Validação: negação e fronteira de palavra ----------
test('fala sem a negação do alvo é recusada', () => {
  assert.equal(speechMatches(['I can read this'], "I can't read this"), false);
  assert.equal(speechMatches(['I do feel well'], 'I do not feel well'), false);
  assert.equal(speechMatches(['I can hear you'], "I can't hear you"), false);
});
test('fala com negação (contraída ou não) é aceita', () => {
  assert.equal(speechMatches(["I can't read this"], "I can't read this"), true);
  assert.equal(speechMatches(['I cannot read this'], "I can't read this"), true);
  assert.equal(speechMatches(['well, I can not read this today'], "I can't read this"), true);
});
test('negação extra invertendo o sentido é recusada', () => {
  assert.equal(speechMatches(["I can't play"], 'I can play'), false);
  assert.equal(typedMatches("I don't like it", 'I like it'), false);
});
test('fronteira de palavra: alvo dentro de outra palavra não conta', () => {
  assert.equal(containsPhrase('I love candy', 'can'), false);
  assert.equal(containsPhrase('Can I play?', 'can i play'), true);
  assert.equal(speechMatches(['candy is good'], 'can'), false);
});
test('alternativas aceitas (contração/please) com trava de negação', () => {
  const alts = ["I'd like a coffee", 'I would like a coffee, please'];
  assert.equal(typedMatchesAny('i would like a coffee please', alts), true);
  assert.equal(typedMatchesAny("I'd like a coffee", alts), true);
  assert.equal(speechMatchesAny(['I can not read this'], ["I can't read this", 'I cannot read this']), true);
  assert.equal(speechMatchesAny(['I can read this'], ["I can't read this", 'I cannot read this']), false);
});
test('digitação perdoa pontuação/maiúscula/1 letra, não palavra trocada', () => {
  assert.equal(typedMatches('how much is it', 'How much is it?'), true);
  assert.equal(typedMatches('I need my medcine', 'I need my medicine'), true);
  assert.equal(typedMatches('I need your medicine', 'I need my medicine'), false);
});

// ---------- Produção guiada ----------
test('checklist de produção com fronteira de palavra', () => {
  const checklist = [
    { id: 'pediu', labelPt: 'Pediu', anyOf: ["i'd like", 'can i have'] },
    { id: 'cafe', labelPt: 'Café', anyOf: ['coffee'] },
    { id: 'preco', labelPt: 'Preço', anyOf: ['how much is it'] },
  ];
  const ok = checkProduction("I'd like a coffee. How much is it?", checklist);
  assert.deepEqual(ok.map((r) => r.done), [true, true, true]);
  const missing = checkProduction('Coffee, please!', checklist);
  assert.deepEqual(missing.map((r) => r.done), [false, true, false]);
  const inside = checkProduction('I drink coffeecake', checklist);
  assert.equal(inside[1].done, false);
});

// ---------- Corações ----------
test('subir limite de corações não enche na hora', () => {
  const p = { ...newProfile('A', '🙂', 'adults'), hearts: 2, maxHearts: 5 };
  const raised = setMaxHearts(p, 20);
  assert.equal(raised.maxHearts, 20);
  assert.equal(raised.hearts, 2);
  const lowered = setMaxHearts({ ...p, hearts: 5 }, 3);
  assert.equal(lowered.hearts, 3);
  // repetir o truque não rende nada
  assert.equal(setMaxHearts(setMaxHearts(raised, 5), 20).hearts, 2);
});

// ---------- Missões viáveis + combo persistente ----------
test('missão de revisão só com item vencido', () => {
  const review = QUEST_POOL.find((q) => q.id === 'review1')!;
  const base = { lessonsLeft: 20, xpAvailableToday: 500, hasSpeaking: true, hasListening: true, hasPairs: true };
  assert.equal(questFeasible(review, { ...base, dueReviews: 0 }), false);
  assert.equal(questFeasible(review, { ...base, dueReviews: 1 }), true);
});
test('combo persiste entre lições no mesmo dia', () => {
  let p = newProfile('A', '🙂', 'adults');
  for (let i = 0; i < 6; i++) p = questsAfterAnswer(p, 'gap', true);
  assert.equal(p.comboDay?.current, 6);
  // "outra lição": continua de onde parou, sem zerar
  for (let i = 0; i < 4; i++) p = questsAfterAnswer(p, 'speaking', true);
  assert.equal(p.comboDay?.best, 10);
  p = questsAfterAnswer(p, 'gap', false);
  assert.equal(p.comboDay?.current, 0);
  assert.equal(p.comboDay?.best, 10);
});
test('treino não conta como lição na missão (sem farm)', () => {
  const p = newProfile('A', '🙂', 'adults');
  const after = questsAfterLesson(p, { mistakes: 0, practice: true, review: false });
  assert.equal(after.quests?.progress.lessons ?? 0, 0);
  const afterTraining = questsAfterLesson(p, { mistakes: 0, practice: false, review: false, training: true });
  assert.equal(afterTraining.quests?.progress.lessons ?? 0, 0);
});
test('sorteio nunca entrega missão inviável', () => {
  const ctx = { dueReviews: 0, lessonsLeft: 0, xpAvailableToday: 31, hasSpeaking: true, hasListening: true, hasPairs: false };
  const p = newProfile('A', '🙂', 'adults');
  for (let d = 1; d <= 31; d++) {
    for (const id of pickQuests(p, `2027-02-${String(d).padStart(2, '0')}`, ctx)) {
      assert.equal(questFeasible(QUEST_POOL.find((q) => q.id === id)!, ctx), true, id);
    }
  }
});

// ---------- XP de treino decrescente ----------
test('XP de treino decresce e fecha o farm', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 20].map(trainingXpFor), [10, 8, 6, 4, 2, 1, 0, 0]);
  let p = newProfile('A', '🙂', 'adults');
  const gains: number[] = [];
  for (let i = 0; i < 8; i++) {
    const out = completeLesson(p, { levelId: '', mistakes: 0, practice: false, review: false, training: true });
    gains.push(out.reward.xp);
    p = out.profile;
  }
  assert.deepEqual(gains, [10, 8, 6, 4, 2, 1, 0, 0]);
});

// ---------- Migração v1 → v2 ----------
function fakeStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
  };
}
test('migração v1→v2 preserva perfis, XP, corações e progresso', () => {
  const v1 = {
    version: 1,
    activeProfileId: 'usr_1',
    profiles: [
      {
        id: 'usr_1', name: 'Vovó Rosa', avatar: '👵', photo: null, ageGroup: 'seniors',
        xp: 340, weeklyXp: 60, weekId: '2026-W52', streak: 4, lastActiveDate: '2026-12-28',
        streakFreezes: 1, hearts: 3, maxHearts: 5, heartsUpdatedAt: 123,
        completedLevels: ['s_u1_l1', 's_u1_l2'], badges: ['first_lesson'], createdAt: 1000,
        lessonInProgress: null, history: [{ at: 1, kind: 'lesson', title: 'Oi!', xp: 20 }],
        answers: { correct: 50, wrong: 5 }, inactivityResetFor: null, notice: null,
        dailyGoal: 20, dailyXp: 20, dailyDate: '2026-12-28', goalDays: 2,
        reviews: { s_u1_l1_e1: { box: 1, due: 999, misses: 2 } }, mastered: 3,
        quests: null, chestsOpened: 1,
      },
    ],
  };
  const storage = fakeStorage({ 'duo-learn:v1': JSON.stringify(v1) });
  const { state, migratedFromV1, warning } = loadState(storage);
  assert.equal(migratedFromV1, true);
  assert.ok(warning);
  assert.equal(state.version, 2);
  const p = state.profiles[0];
  assert.equal(p.name, 'Vovó Rosa');
  assert.equal(p.xp, 340);
  assert.equal(p.hearts, 3);
  assert.deepEqual(p.completedLevels, ['s_u1_l1', 's_u1_l2']);
  assert.equal(p.reviews.s_u1_l1_e1.misses, 2);
  assert.equal(p.level, 'A1');
  assert.deepEqual(p.completedLessons, []);
  assert.equal(p.tutorialSeen, true);
  // chave v1 intocada
  assert.equal(storage.map.get('duo-learn:v1'), JSON.stringify(v1));
});
test('dado corrompido é preservado, nunca sobrescrito', () => {
  const storage = fakeStorage({ 'duo-learn:v2': '{quebrado!!!' });
  const { state, warning } = loadState(storage);
  assert.equal(state.profiles.length, 0);
  assert.ok(warning?.includes('cópia intacta'));
  assert.equal(storage.map.get('duo-learn:v2'), '{quebrado!!!');
  const copies = [...storage.map.entries()].filter(([k]) => k.startsWith('duo-learn:corrupt-'));
  assert.equal(copies.length, 1);
  assert.equal(copies[0][1], '{quebrado!!!');
  // preservar de novo não duplica nem sobrescreve
  preserveCorrupt('{quebrado!!!', storage);
  assert.equal([...storage.map.keys()].filter((k) => k.startsWith('duo-learn:corrupt-')).length, 1);
});
test('erro ao salvar é devolvido, não engolido', () => {
  const full = { setItem: () => { throw new Error('QuotaExceeded'); } };
  const err = saveState(parseState({ profiles: [] }), full);
  assert.ok(err && err.includes('Não consegui salvar'));
  const ok = fakeStorage();
  assert.equal(saveState(parseState({ profiles: [] }), ok), null);
  assert.ok(ok.map.get('duo-learn:v2'));
});
test('histórico é podado no limite', () => {
  const history = Array.from({ length: 500 }, (_, i) => ({ at: i, kind: 'lesson', title: `L${i}`, xp: 1 }));
  const state = parseState({ profiles: [{ id: 'x', name: 'X', history }] });
  assert.equal(state.profiles[0].history.length, 200);
});

// ---------- Merge de backup ----------
test('merge de backup não descarta progresso mais novo e relata', () => {
  const older = { ...newProfile('Ana', '🦁', 'kids'), id: 'p1', xp: 500, updatedAt: 1000, completedLessons: ['kids-a1-01'] };
  const newer = {
    ...newProfile('Ana', '🦁', 'kids'), id: 'p1', xp: 120, updatedAt: 2000,
    completedLessons: ['kids-a1-01', 'kids-a1-02'], learnedChunks: ['kids-c-can-i-play'], hearts: 1,
  };
  const current: AppState = { version: 2, profiles: [older], activeProfileId: 'p1', settings: { muted: false } };
  const incoming: AppState = { version: 2, profiles: [newer], activeProfileId: 'p1', settings: { muted: false } };
  const { state, lines } = mergeStatesWithReport(current, incoming);
  const p = state.profiles[0];
  assert.equal(p.xp, 500); // maior XP mantido
  assert.deepEqual(p.completedLessons.sort(), ['kids-a1-01', 'kids-a1-02']); // lição nova não some
  assert.deepEqual(p.learnedChunks, ['kids-c-can-i-play']);
  assert.equal(p.hearts, 1); // base é o mais recente
  assert.ok(lines[0].includes('Ana'));
  // perfil novo entra e é relatado
  const withNew = mergeStatesWithReport(current, {
    ...incoming,
    profiles: [{ ...newProfile('Leo', '🐼', 'teens'), id: 'p2', xp: 40 }],
  });
  assert.equal(withNew.state.profiles.length, 2);
  assert.ok(withNew.lines[0].includes('Perfil novo'));
});

// ---------- Gerador sob demanda ----------
test('gerador só usa chunk aprendido', () => {
  const learned = chunksById(lessonsFor('adults')[0].chunks.filter((c) => /like|much/.test(c.text)).map((c) => c.id));
  const exercises = generateTraining(learned, 'seed-1');
  assert.ok(exercises.length >= 4);
  const blob = JSON.stringify(exercises).toLowerCase();
  assert.ok(!blob.includes('orange juice'), 'não pode vazar chunk não aprendido');
  assert.ok(!blob.includes('can i have'), 'não pode vazar chunk não aprendido');
  assert.deepEqual(generateTraining([], 'seed'), []);
  // determinístico por seed, varia com seed diferente
  assert.deepEqual(generateTraining(learned, 'seed-1'), exercises);
});
test('gerador cobre os moldes e respostas válidas', () => {
  const learned = chunksById(lessonsFor('seniors')[0].chunks.map((c) => c.id));
  const exercises = generateTraining(learned, 'seed-2');
  for (const e of exercises) {
    if (e.type === 'comprehension' || e.type === 'gap') {
      assert.ok(e.answerIndex >= 0 && e.answerIndex < e.options.length);
    }
    if (e.type === 'wordbank') {
      for (const w of e.answerEn.split(' ')) assert.ok(e.words.includes(w), w);
    }
  }
});

// ---------- Nivelamento ----------
test('nivelamento libera sem punir e sem prometer demais', () => {
  const allRight = [0, 0, 0, 0, 0, 0, 0, 0];
  const top = placementResult(allRight, 20);
  assert.equal(top.score, 8);
  assert.ok(top.unlockedThrough > 0 && top.unlockedThrough <= 10);
  const none = placementResult([1, 1, 1, 1, 1, 1, 1, 1], 20);
  assert.equal(none.unlockedThrough, 0);
  assert.ok(none.messagePt.length > 0);
});

// ---------- Preferências v2.1 (temas, fonte, leitura) ----------
test('tema: seguir o aparelho reage ao sistema; claro/escuro/livro mandam', () => {
  assert.equal(resolveTheme('system', true), 'dark');
  assert.equal(resolveTheme('system', false), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('book', true), 'book');
  assert.equal(resolveTheme('book', false), 'book');
  assert.equal(normalizePrefs({ theme: 'book' }).theme, 'book');
  assert.equal(resolveReduceMotion('system', true), true);
  assert.equal(resolveReduceMotion('full', true), false);
  assert.equal(resolveReduceMotion('reduce', false), true);
});
test('fonte: degraus sobre a base da trilha (60+ parte maior)', () => {
  assert.equal(FONT_STEPS.length >= 4, true);
  assert.equal(fontPx('adults', 1), 16);
  assert.equal(fontPx('seniors', 1), 20);
  assert.ok(fontPx('seniors', 4) > fontPx('seniors', 1));
  assert.ok(fontPx('kids', 0) < fontPx('kids', 1));
  assert.equal(fontPx('adults', 99), fontPx('adults', FONT_STEPS.length - 1));
  assert.equal(fontPx('adults', -3), fontPx('adults', 0));
});
test('preferências inválidas caem no padrão sem quebrar', () => {
  const p = normalizePrefs({ theme: 'azul', fontStep: 99, voiceRate: 7, readingMode: 'x', highContrast: 'sim' });
  assert.equal(p.theme, DEFAULT_PREFS.theme);
  assert.equal(p.fontStep, FONT_STEPS.length - 1);
  assert.equal(p.voiceRate, DEFAULT_PREFS.voiceRate);
  assert.equal(p.readingMode, DEFAULT_PREFS.readingMode);
  assert.equal(p.highContrast, false);
  assert.deepEqual(normalizePrefs(null), DEFAULT_PREFS);
});
test('migração v2.0 → v2.1: progresso e mudo preservados, prefs ganham padrão', () => {
  const v20 = {
    version: 2,
    profiles: [
      {
        id: 'p1', name: 'Eder', ageGroup: 'adults', xp: 340, completedLessons: ['adults-01'],
        learnedChunks: ['c1'], updatedAt: 123, tutorialSeen: true,
      },
    ],
    activeProfileId: 'p1',
    settings: { muted: true },
  };
  const state = parseState(v20);
  assert.equal(state.profiles[0].xp, 340);
  assert.deepEqual(state.profiles[0].completedLessons, ['adults-01']);
  assert.equal(state.settings.muted, true);
  assert.deepEqual(state.profiles[0].prefs, DEFAULT_PREFS);
  assert.deepEqual(state.settings.prefs, DEFAULT_PREFS);
});
test('preferências salvas sobrevivem ao parse (ida e volta)', () => {
  const prefs = { ...DEFAULT_PREFS, theme: 'dark' as const, accent: 'verde' as const, fontStep: 3, readingMode: 'hidden-translation' as const };
  const state = parseState({
    version: 2,
    profiles: [{ id: 'p1', name: 'Ana', prefs }],
    activeProfileId: 'p1',
    settings: { muted: false, prefs, prefsUpdatedAt: 999 },
  });
  assert.deepEqual(state.profiles[0].prefs, prefs);
  assert.equal(state.settings.prefs.theme, 'dark');
  assert.equal(state.settings.prefsUpdatedAt, 999);
});


// ---------- Voz/TTS v2.3: ranking, escolha, diálogo, prosódia ----------
const V = (name: string, lang: string, extra: Partial<VoiceLike> = {}): VoiceLike => ({
  name,
  lang,
  voiceURI: `${name}|${lang}`,
  ...extra,
});
test('ranking: voz natural vence compacta e robótica', () => {
  const voices = [
    V('English (United States) Compact', 'en-US'),
    V('eSpeak English', 'en-US'),
    V('Microsoft Aria Online (Natural) - English (United States)', 'en-US'),
    V('Google US English', 'en-US'),
  ];
  const ranked = rankVoices(voices);
  assert.match(ranked[0].name, /Aria/);
  assert.match(ranked[1].name, /Google/);
  assert.equal(voiceTier(ranked[0]), 'boa');
  assert.equal(voiceTier(voices[0]), 'ruim');
  assert.ok(scoreVoice(V('Samantha', 'en-US')) > scoreVoice(V('Fred', 'en-US')));
});
test('ranking: qualidade igual, en-US vence en-GB; natural GB vence básica US', () => {
  assert.equal(rankVoices([V('Daniel', 'en-GB'), V('Samantha', 'en-US')])[0].name, 'Samantha');
  assert.equal(
    rankVoices([V('English (United States)', 'en-US'), V('Microsoft Sonia Online (Natural)', 'en-GB')])[0].name,
    'Microsoft Sonia Online (Natural)',
  );
  // voz que não é inglês nunca entra
  assert.deepEqual(rankVoices([V('Google português do Brasil', 'pt-BR')]), []);
});
test('escolha salva vale; voz que sumiu cai pra automática', () => {
  const voices = [V('Google US English', 'en-US'), V('Samantha', 'en-US')];
  assert.equal(pickVoice(voices, 'Samantha|en-US')?.name, 'Samantha');
  assert.equal(pickVoice(voices, 'VozQueSumiu|en-US')?.name, 'Google US English');
  assert.equal(pickVoice(voices, null)?.name, 'Google US English');
  assert.equal(pickVoice([], null), null);
  assert.equal(normalizePrefs({ voiceURI: 'Samantha|en-US' }).voiceURI, 'Samantha|en-US');
  assert.equal(normalizePrefs({ voiceURI: 42 }).voiceURI, null);
  assert.equal(normalizePrefs({}).voiceURI, null);
});
test('diálogo: duas vozes boas de gêneros diferentes; sem segunda boa, mesma voz', () => {
  const pair = pickDialogueVoices(
    [V('Microsoft Aria Online (Natural)', 'en-US'), V('Microsoft Guy Online (Natural)', 'en-US'), V('Samantha', 'en-US')],
    null,
  );
  assert.match(pair.a!.name, /Aria/);
  assert.match(pair.b!.name, /Guy/);
  const solo = pickDialogueVoices([V('Samantha', 'en-US'), V('English Compact', 'en-US')], null);
  assert.equal(solo.a?.name, 'Samantha');
  assert.equal(solo.b?.name, 'Samantha');
  // escolha salva vira o falante A
  const saved = pickDialogueVoices([V('Google US English', 'en-US'), V('Daniel', 'en-GB')], 'Daniel|en-GB');
  assert.equal(saved.a?.name, 'Daniel');
  assert.equal(saved.b?.name, 'Google US English');
});
test('prosódia: pitch sutil, devagar 0.7x, taxa com piso/teto', () => {
  assert.ok(Math.abs(dialoguePitch('a') - 1) <= 0.05);
  assert.ok(Math.abs(dialoguePitch('b') - 1) <= 0.05);
  assert.notEqual(dialoguePitch('a'), dialoguePitch('b'));
  assert.equal(SLOW_RATE_FACTOR, 0.7);
  assert.equal(clampRate(0.3), 0.55);
  assert.equal(clampRate(2), 1.3);
  assert.equal(clampRate(0.95), 0.95);
});
test('texto falado: pontuação garantida, abreviação aberta, frase longa quebrada', () => {
  assert.equal(prepareSpokenText('How much is it'), 'How much is it.');
  assert.equal(prepareSpokenText('How much is it?'), 'How much is it?');
  assert.equal(prepareSpokenText('Mr. Smith is here'), 'Mister Smith is here.');
  const chunks = splitSpokenChunks(
    'I would like a cheese sandwich and an orange juice, please, and could you also bring some water for my friend?',
  );
  assert.ok(chunks.length >= 2);
  assert.deepEqual(splitSpokenChunks(''), []);
  assert.equal(friendlyVoiceName(V('Microsoft Aria Online (Natural) - English (United States)', 'en-US')), 'Aria (natural)');
  assert.equal(friendlyVoiceName(V('Google US English', 'en-US')), 'Google — inglês dos EUA');
});


// ---------- Notificações push (v2.4) ----------
import { DEFAULT_NOTIF, horaNotifValida, normalizeNotifPrefs, prefsCentral, suportePush } from '../src/lib/notificacoes';
test('notificações: padrão desligado às 19:00 e migração v2.3 sem perder nada', () => {
  assert.deepEqual(normalizeNotifPrefs(undefined), DEFAULT_NOTIF);
  assert.deepEqual(normalizeNotifPrefs(null), DEFAULT_NOTIF);
  const antes = parseState({ profiles: [{ id: 'x', name: 'X', xp: 120 }], settings: { muted: true } });
  assert.equal(antes.profiles[0].xp, 120);
  assert.equal(antes.settings.muted, true);
  assert.deepEqual(antes.settings.notificacoes, DEFAULT_NOTIF);
  const depois = parseState({
    profiles: [{ id: 'x', name: 'X', xp: 120 }],
    settings: { notificacoes: { ativo: true, hora: '07:30', naoAvisarSeEstudou: false } },
  });
  assert.deepEqual(depois.settings.notificacoes, { ativo: true, hora: '07:30', naoAvisarSeEstudou: false });
});
test('notificações: hora inválida cai no padrão e prefs da Central têm o formato certo', () => {
  assert.equal(horaNotifValida('19:00'), true);
  assert.equal(horaNotifValida('24:00'), false);
  assert.equal(normalizeNotifPrefs({ ativo: true, hora: '25:99' }).hora, '19:00');
  assert.deepEqual(prefsCentral({ ativo: true, hora: '07:30', naoAvisarSeEstudou: true }), {
    tipos: { lembrete: { ativo: true, hora: '07:30' } },
    naoAvisarSeAbriu: true,
  });
});
test('notificações: iPhone sem instalar explica, com suporte libera', () => {
  const base = { sw: true, push: true, notification: true, ios: false, standalone: false };
  assert.equal(suportePush(base), 'ok');
  assert.equal(suportePush({ ...base, push: false, ios: true }), 'ios-instalar');
  assert.equal(suportePush({ ...base, push: false, ios: true, standalone: true }), 'sem-suporte');
  assert.equal(suportePush({ ...base, sw: false }), 'sem-suporte');
});

console.log(`\n${passed} testes passaram${process.exitCode ? ' (com falhas acima)' : ' ✔'}`);
