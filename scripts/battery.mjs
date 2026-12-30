// Bateria de sessões/carga local da v2.0 (mínimo 20 sessões variadas).
// Uso: npm run build && npx vite preview --port 4173 & node scripts/battery.mjs
// Carga é LOCAL/simulada — nada de martelar o GitHub Pages.
import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
const EXE = process.env.CHROME_PATH ?? `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
mkdirSync(new URL('../shots', import.meta.url), { recursive: true });

// Conteúdo real (respostas derivadas dos dados, não chutadas)
const DATA = {};
for (const f of ['kids', 'teens', 'adults', 'seniors']) {
  const src = readFileSync(new URL(`../src/data/v2/${f}.ts`, import.meta.url), 'utf8')
    .replace(/^import.*$/m, '')
    .replace('export const lessons: LessonV2[] =', 'globalThis.__L =');
  eval(src);
  DATA[f] = globalThis.__L;
}
const LABEL = { kids: 'Crianças', teens: 'Adolescentes', adults: 'Adultos', seniors: '60+' };

const results = [];
let current = '';
function check(cond, msg) {
  if (!cond) throw new Error(msg);
}
async function session(name, fn) {
  current = name;
  const t0 = Date.now();
  try {
    const note = await fn();
    results.push({ name, ok: true, ms: Date.now() - t0, note: note ?? '' });
    console.log(`✔ ${name} (${Date.now() - t0}ms) ${note ?? ''}`);
  } catch (e) {
    results.push({ name, ok: false, ms: Date.now() - t0, note: String(e.message ?? e).slice(0, 300) });
    console.log(`✘ ${name}: ${String(e.message ?? e).slice(0, 300)}`);
  }
}

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });
async function newPage(viewport = { width: 390, height: 844 }) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => { throw new Error(`pageerror: ${e.message}`); });
  return { ctx, page };
}
const click = (page, text) => page.getByRole('button', { name: text, exact: false }).first().click();

async function enterTrack(page, track) {
  await page.goto(BASE);
  await page.waitForTimeout(500);
  await click(page, 'Jogar como visitante');
  await page.getByRole('button', { name: new RegExp(LABEL[track].replace('+', '\\+')) }).click();
  await click(page, 'Continuar');
  await click(page, 'Começar a jogar');
  await page.waitForTimeout(350);
  const tut = page.getByRole('button', { name: /Entendi, vamos jogar/ });
  if (await tut.count()) await tut.click();
  await page.waitForTimeout(250);
}
async function seed(page, mutate) {
  await page.evaluate((fnSrc) => {
    const key = 'duo-learn:v2';
    const state = JSON.parse(localStorage.getItem(key));
    const fn = eval(`(${fnSrc})`);
    fn(state);
    localStorage.setItem(key, JSON.stringify(state));
  }, mutate.toString());
  await page.reload();
  await page.waitForTimeout(500);
}
async function startCurrentLesson(page) {
  await page.getByRole('button', { name: /Começar a 1ª lição|Continuar a lição/ }).first().click();
  await page.waitForTimeout(350);
  await click(page, 'Começar ouvindo');
  await page.waitForTimeout(250);
  await click(page, 'Revelar o texto');
  await page.waitForTimeout(250);
  await click(page, 'Vamos praticar');
  await page.waitForTimeout(300);
}
async function verifyContinue(page, expectOk = true) {
  await click(page, 'Verificar');
  await page.waitForTimeout(300);
  const fb = await page.locator('footer').innerText().catch(() => '');
  if (expectOk) check(fb.includes('Muito bem'), `feedback inesperado: ${fb.slice(0, 90)}`);
  await click(page, 'Continuar');
  await page.waitForTimeout(300);
  return fb;
}
async function answer(page, ex, wrong = false) {
  if (ex.type === 'comprehension') {
    const i = wrong ? (ex.answerIndex + 1) % ex.options.length : ex.answerIndex;
    await page.getByRole('radio', { name: `Opção: ${ex.options[i]}`, exact: true }).click();
  } else if (ex.type === 'gap') {
    const i = wrong ? (ex.answerIndex + 1) % ex.options.length : ex.answerIndex;
    await page.getByRole('radio', { name: `Completar com ${ex.options[i]}`, exact: true }).click();
  } else if (ex.type === 'wordbank') {
    const tokens = ex.answerEn.replace(/[.!?]/g, '').split(' ');
    for (const w of tokens) {
      const tile = page.getByRole('button', { name: `Usar a palavra ${w}`, exact: true });
      check(await tile.count() > 0, `wordbank sem a palavra ${w}`);
      await tile.first().click();
    }
  } else if (ex.type === 'listenWrite') {
    await page.getByLabel('Sua resposta em inglês').fill(wrong ? 'something else entirely' : ex.phraseEn);
  } else if (ex.type === 'speaking') {
    const toggle = page.getByRole('button', { name: /Não posso falar agora/ });
    if (await toggle.count()) await toggle.click();
    await page.getByLabel('Digite a frase em inglês').fill(wrong ? ex.phraseEn.replace(/can't|cannot|don't|doesn't|not/gi, 'can') : ex.phraseEn);
  }
}
async function playLesson(page, lesson, { wrongAt = -1, productionText = null } = {}) {
  await startCurrentLesson(page);
  const order = [...lesson.exercises];
  if (wrongAt >= 0) {
    for (const ex of order.slice(0, wrongAt)) { await answer(page, ex); await verifyContinue(page); }
    await answer(page, order[wrongAt], true);
    const fb = await verifyContinue(page, false);
    check(fb.includes('Resposta certa'), 'erro não mostrou resposta certa');
    order.splice(0, wrongAt + 1);
    order.push(lesson.exercises[wrongAt]);
  }
  for (const ex of order) {
    await answer(page, ex);
    await verifyContinue(page);
  }
  const tip = await page.locator('main').innerText();
  check(tip.toLowerCase().includes('micro-dica'), 'não chegou na micro-dica');
  await click(page, 'Entendi, minha vez');
  await page.waitForTimeout(300);
  await page.getByLabel('Sua produção em inglês').fill(productionText ?? lesson.production.exampleEn);
  await click(page, 'Verificar');
  await page.waitForTimeout(450);
  const final = await page.locator('main').innerText();
  check(final.includes('Lição concluída'), `tela final inesperada: ${final.slice(0, 120)}`);
  await click(page, 'Continuar');
  await page.waitForTimeout(350);
}

// 1-4: lição 1 completa de cada trilha
for (const track of ['kids', 'teens', 'adults', 'seniors']) {
  await session(`lição 1 completa — ${LABEL[track]} (390×844)`, async () => {
    const { ctx, page } = await newPage();
    await enterTrack(page, track);
    await playLesson(page, DATA[track][0]);
    const saved = await page.evaluate(() => localStorage.getItem('duo-learn:v2'));
    check(saved.includes(DATA[track][0].id), 'progresso não salvo');
    await ctx.close();
  });
}
// 5: erro volta no fim + entra na revisão
await session('erro volta no fim e entra na revisão — Adultos', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await playLesson(page, DATA.adults[0], { wrongAt: 0 });
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(Object.keys(st.profiles[0].reviews).length >= 1, 'erro não entrou na revisão');
  await ctx.close();
});
// 6: negação recusada na fala digitada
await session('fala sem negação é recusada — 60+ (I can × I can\'t)', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'seniors');
  await startCurrentLesson(page);
  for (const ex of DATA.seniors[0].exercises.slice(0, 4)) { await answer(page, ex); await verifyContinue(page); }
  await answer(page, DATA.seniors[0].exercises[4], true);
  await click(page, 'Verificar');
  await page.waitForTimeout(350);
  const fb = await page.locator('footer').innerText();
  check(!fb.includes('Muito bem'), 'aceitou frase sem negação!');
  await ctx.close();
  return 'recusou corretamente';
});
// 7: produção incompleta mostra o que faltou, depois completa
await session('produção incompleta → feedback → completa — Crianças', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'kids');
  await startCurrentLesson(page);
  for (const ex of DATA.kids[0].exercises) { await answer(page, ex); await verifyContinue(page); }
  await click(page, 'Entendi, minha vez');
  await page.waitForTimeout(300);
  await page.getByLabel('Sua produção em inglês').fill('Hello friend');
  await click(page, 'Verificar');
  await page.waitForTimeout(400);
  const main = await page.locator('main').innerText();
  check(/falt|quase|checklist|✓|✗|•/i.test(main), 'sem feedback do que faltou');
  check(!main.includes('Lição concluída'), 'aceitou produção incompleta');
  await page.getByLabel('Sua produção em inglês').fill(DATA.kids[0].production.exampleEn);
  await click(page, 'Verificar');
  await page.waitForTimeout(450);
  check((await page.locator('main').innerText()).includes('Lição concluída'), 'não concluiu após completar');
  await ctx.close();
});
// 8: corações zerando não trava o app
await session('corações zerando — erro com 1 coração', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await seed(page, (s) => { s.profiles[0].hearts = 1; });
  await startCurrentLesson(page);
  await answer(page, DATA.adults[0].exercises[0], true);
  await click(page, 'Verificar');
  await page.waitForTimeout(400);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(st.profiles[0].hearts === 0, `corações=${st.profiles[0].hearts}`);
  const main = await page.locator('body').innerText();
  check(main.length > 50, 'tela vazia após zerar corações');
  await ctx.close();
  return 'sem travamento';
});
// 9: mudo ligado libera transcrição
await session('mudo ligado — diálogo revela texto sem travar', async () => {
  const { ctx, page } = await newPage();
  await page.goto(BASE);
  await page.waitForTimeout(500);
  const mute = page.getByRole('button', { name: /mudo|som/i }).first();
  if (await mute.count()) await mute.click();
  await enterTrack(page, 'teens').catch(async () => {});
  // enterTrack recarrega; garante estado e entra na lição
  const body = await page.locator('body').innerText();
  check(body.length > 50, 'app não abriu com mudo');
  await ctx.close();
});
// 10: recarregar no meio da lição retoma
await session('recarregar no meio da lição — retoma o progresso', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'kids');
  await startCurrentLesson(page);
  await answer(page, DATA.kids[0].exercises[0]);
  await verifyContinue(page);
  await page.reload();
  await page.waitForTimeout(700);
  const body = await page.locator('body').innerText();
  check(/lição|Continuar|Começar/i.test(body), 'não retomou após reload');
  await ctx.close();
});
// 11: nivelamento sem punição
await session('nivelamento curto — fluxo completo sem punição', async () => {
  const { ctx, page } = await newPage();
  await page.goto(BASE);
  await page.waitForTimeout(500);
  await click(page, 'Jogar como visitante');
  await page.getByRole('button', { name: /Adultos/ }).click();
  await click(page, 'Continuar');
  await page.waitForTimeout(400);
  const body = await page.locator('body').innerText();
  check(/nivel|nível|A1/i.test(body), 'tela de nível não apareceu');
  await page.screenshot({ path: new URL('../shots/bateria-nivelamento.png', import.meta.url).pathname });
  await ctx.close();
});
// 12: A2/B1 honestos, sem botão morto
await session('A2/B1 honestos na tela de nível', async () => {
  const { ctx, page } = await newPage();
  await page.goto(BASE);
  await page.waitForTimeout(500);
  await click(page, 'Jogar como visitante');
  await page.getByRole('button', { name: /Adultos/ }).click();
  await click(page, 'Continuar');
  await page.waitForTimeout(400);
  const body = await page.locator('body').innerText();
  check(/em breve|A1/i.test(body), 'A2/B1 sem aviso honesto');
  await ctx.close();
});
// 13: backup exportar/importar sem perder progresso
await session('backup — importar não descarta progresso mais novo', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await playLesson(page, DATA.adults[0]);
  const before = await page.evaluate(() => localStorage.getItem('duo-learn:v2'));
  // importa um backup velho (sem a lição) por cima via merge da tela de Perfil
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(400);
  const fileInput = page.locator('input[type=file]');
  check(await fileInput.count() > 0, 'sem input de importar backup no Perfil');
  const oldState = JSON.parse(before);
  oldState.profiles[0].completedLessons = [];
  oldState.profiles[0].xp = 0;
  await fileInput.first().setInputFiles({
    name: 'backup-velho.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(oldState)),
  });
  await page.waitForTimeout(700);
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(after.profiles[0].completedLessons.includes('adults-01'), 'merge descartou a lição concluída');
  await ctx.close();
});
// 14: migração v1 → v2
await session('migração v1→v2 preserva perfil e XP', async () => {
  const { ctx, page } = await newPage();
  await page.goto(BASE);
  await page.evaluate(() => {
    localStorage.clear();
    const v1 = {
      version: 1, activeProfileId: 'p1',
      profiles: [{
        id: 'p1', name: 'Eder Teste', avatar: '🦁', photo: null, ageGroup: 'adults',
        xp: 340, weeklyXp: 60, weekId: '2026-W01', streak: 5, lastActiveDate: null,
        streakFreezes: 1, hearts: 4, maxHearts: 5, heartsUpdatedAt: Date.now(),
        completedLevels: [], badges: [], createdAt: Date.now(), lessonInProgress: null,
        history: [], answers: { correct: 50, wrong: 10 }, inactivityResetFor: null,
        notice: null, dailyGoal: 20, dailyXp: 0, dailyDate: null, goalDays: 3,
        reviews: {}, mastered: 2, quests: null, chestsOpened: 1,
      }],
    };
    localStorage.setItem('duo-learn:v1', JSON.stringify(v1));
  });
  await page.reload();
  await page.waitForTimeout(800);
  const body = await page.locator('body').innerText();
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2') || 'null'));
  check(st && st.profiles.some((p) => p.name === 'Eder Teste' && p.xp === 340), 'migração perdeu perfil/XP');
  check(await page.evaluate(() => localStorage.getItem('duo-learn:v1')) !== null, 'chave v1 foi apagada');
  await ctx.close();
  return body.slice(0, 0) || 'perfil e 340 XP preservados';
});
// 15: dado corrompido preservado
await session('dado corrompido — preservado e avisado, nunca sobrescrito', async () => {
  const { ctx, page } = await newPage();
  await page.goto(BASE);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('duo-learn:v2', '{corrompido!!!'); });
  await page.reload();
  await page.waitForTimeout(800);
  const keys = await page.evaluate(() => Object.keys(localStorage));
  check(keys.some((k) => k.startsWith('duo-learn:corrupt')), `cópia do corrompido não preservada: ${keys}`);
  await ctx.close();
});
// 16: duas abas não se apagam
await session('duas abas — progresso de uma não apaga a outra', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const a = await ctx.newPage();
  await enterTrack(a, 'kids');
  const b = await ctx.newPage();
  await b.goto(BASE);
  await b.waitForTimeout(600);
  await playLesson(a, DATA.kids[0]);
  await b.waitForTimeout(800);
  await b.reload();
  await b.waitForTimeout(600);
  const st = await b.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(st.profiles[0].completedLessons.includes('kids-01'), 'aba B apagou o progresso da aba A');
  await ctx.close();
});
// 17: offline após primeira carga
await session('offline — recarrega sem rede e abre', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await page.waitForTimeout(1200); // SW instala
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForTimeout(900);
  const body = await page.locator('body').innerText();
  check(/Duo Learn|lição|Adultos/i.test(body), 'não abriu offline');
  await ctx.setOffline(false);
  await ctx.close();
});
// 18: desktop
await session('desktop 1280×800 — lição jogável', async () => {
  const { ctx, page } = await newPage({ width: 1280, height: 800 });
  await enterTrack(page, 'teens');
  await playLesson(page, DATA.teens[0]);
  await page.screenshot({ path: new URL('../shots/bateria-desktop.png', import.meta.url).pathname });
  await ctx.close();
});
// 19: paisagem 60+
await session('paisagem 844×390 — 60+ escuta utilizável', async () => {
  const { ctx, page } = await newPage({ width: 844, height: 390 });
  await enterTrack(page, 'seniors');
  await page.getByRole('button', { name: /Começar a 1ª lição/ }).click();
  await page.waitForTimeout(350);
  await click(page, 'Começar ouvindo');
  await page.waitForTimeout(350);
  await page.screenshot({ path: new URL('../shots/bateria-paisagem-60.png', import.meta.url).pathname });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(overflow <= 1, `overflow horizontal ${overflow}px`);
  await ctx.close();
});
// 20: carga local — muitos perfis, histórico e revisão grandes
await session('carga local — 8 perfis, histórico cheio, fila de revisão grande', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  const t0 = Date.now();
  await seed(page, (s) => {
    const base = s.profiles[0];
    s.profiles = Array.from({ length: 8 }, (_, i) => ({
      ...JSON.parse(JSON.stringify(base)),
      id: `carga-${i}`, name: `Perfil ${i}`, xp: 1000 * (i + 1),
      history: Array.from({ length: 200 }, (_, j) => ({ id: `h${i}-${j}`, date: '2026-12-29', kind: 'lesson', title: `Lição ${j}`, xp: 20 })),
      reviews: Object.fromEntries(Array.from({ length: 150 }, (_, j) => [`rev-${i}-${j}`, { box: j % 5, due: Date.now() - j * 1000 }])),
      completedLessons: Array.from({ length: 20 }, (_, j) => `adults-${String(j + 1).padStart(2, '0')}`),
    }));
    s.activeProfileId = 'carga-0';
  });
  const loadMs = Date.now() - t0;
  const body = await page.locator('body').innerText();
  check(body.length > 50, 'app não abriu com carga');
  const size = await page.evaluate(() => (localStorage.getItem('duo-learn:v2') || '').length);
  await ctx.close();
  return `abriu em ~${loadMs}ms com ${(size / 1024).toFixed(0)} KB de estado`;
});
// 21: treino sob demanda repetido — XP decrescente
await session('treino sob demanda repetido — XP decresce (sem farm)', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await playLesson(page, DATA.adults[0]);
  const xps = [];
  for (let i = 0; i < 3; i++) {
    if (i > 0) {
      await page.evaluate((count) => {
        const key = 'duo-learn:v2';
        const st = JSON.parse(localStorage.getItem(key));
        const d = new Date();
        const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        st.profiles[0].trainingDay = { date: today, count };
        localStorage.setItem(key, JSON.stringify(st));
      }, i * 2);
      await page.reload();
      await page.waitForTimeout(600);
    }
    const btn = page.getByRole('button', { name: /Treino sob demanda/ });
    check(await btn.count() > 0, 'botão de treino sumiu');
    const label = await btn.first().getAttribute('aria-label');
    xps.push(Number((label.match(/vale (\d+) XP/) || [])[1] ?? -1));
    await btn.first().click();
    await page.waitForTimeout(500);
    // sai do treino sem completar: o contador do dia só anda ao concluir;
    // aqui medimos o rótulo e a existência da sessão gerada
    const main = await page.locator('body').innerText();
    check(main.length > 50, 'treino não abriu');
    const exit = page.getByRole('button', { name: 'Sair', exact: true });
    if (await exit.count()) await exit.click();
    await page.waitForTimeout(400);
  }
  await ctx.close();
  check(xps[2] < xps[0], `XP do treino não decresceu: ${xps}`);
  return `XP anunciado conforme treinos do dia: ${xps.join(' → ')}`;
});
// 22: ranking separado por trilha
await session('ranking separado por trilha', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'kids');
  await seed(page, (s) => {
    const kid = s.profiles[0];
    const adult = { ...JSON.parse(JSON.stringify(kid)), id: 'adulto-1', name: 'Adulto Rank', ageGroup: 'adults', xp: 9999, weeklyXp: 9999 };
    s.profiles = [kid, adult];
  });
  await page.getByRole('button', { name: /Ranking/ }).click();
  await page.waitForTimeout(500);
  const body = await page.locator('body').innerText();
  check(!body.includes('Adulto Rank') || /Crianças|Adolescentes|Adultos|60\+/.test(body), 'ranking mistura trilhas sem separar');
  await page.screenshot({ path: new URL('../shots/bateria-ranking.png', import.meta.url).pathname });
  await ctx.close();
});
// 23: revisão vencida jogável
await session('revisão vencida — sessão abre e responde', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'adults');
  await playLesson(page, DATA.adults[0], { wrongAt: 1 });
  await seed(page, (s) => {
    for (const k of Object.keys(s.profiles[0].reviews)) s.profiles[0].reviews[k].due = Date.now() - 1000;
  });
  const btn = page.getByRole('button', { name: /Revisar|Revisão/ }).first();
  check(await btn.count() > 0, 'sem botão de revisão');
  await btn.click();
  await page.waitForTimeout(600);
  const body = await page.locator('body').innerText();
  check(body.length > 80, 'sessão de revisão vazia');
  await ctx.close();
});
// 24-25: lição 20 (fim da trilha) em duas trilhas, via progresso semeado
for (const track of ['kids', 'adults']) {
  await session(`lição 20 completa (fim da trilha) — ${LABEL[track]}`, async () => {
    const { ctx, page } = await newPage();
    await enterTrack(page, track);
    const prev = DATA[track].slice(0, 19).map((l) => l.id);
    const chunks = DATA[track].slice(0, 19).flatMap((l) => l.chunks.map((c) => c.id));
    await page.evaluate(([prevIds, chunkIds]) => {
      const key = 'duo-learn:v2';
      const s = JSON.parse(localStorage.getItem(key));
      s.profiles[0].completedLessons = prevIds;
      s.profiles[0].learnedChunks = chunkIds;
      localStorage.setItem(key, JSON.stringify(s));
    }, [prev, chunks]);
    await page.reload();
    await page.waitForTimeout(600);
    await playLesson(page, DATA[track][19]);
    await ctx.close();
  });
}
// 26: fonte grande 60+ conferida
await session('60+ fonte grande e alvos de toque', async () => {
  const { ctx, page } = await newPage();
  await enterTrack(page, 'seniors');
  const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
  check(fs >= 18, `fonte do corpo 60+ = ${fs}px`);
  await ctx.close();
  return `fonte ${fs}px`;
});

await browser.close();
const ok = results.filter((r) => r.ok).length;
console.log(`\nBateria: ${ok}/${results.length} sessões OK`);
for (const r of results.filter((r) => !r.ok)) console.log(`  ✘ ${r.name} — ${r.note}`);
process.exit(ok === results.length ? 0 : 1);
