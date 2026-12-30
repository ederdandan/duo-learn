// Playtest v2.1: temas, fonte, modos de leitura e ajustes.
// Uso: npm run build && npx vite preview --port 4173 & node scripts/playtest-prefs.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
const EXE =
  process.env.CHROME_PATH ?? `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
mkdirSync(new URL('../shots', import.meta.url), { recursive: true });

const problems = [];
const notes = [];
function check(cond, msg) {
  if (!cond) problems.push(msg);
  else notes.push(`✔ ${msg}`);
}

const BASE_PREFS = {
  theme: 'system', accent: 'roxo', fontStep: 1, readingMode: 'bilingual',
  voiceRate: 1, motion: 'system', highContrast: false, autoplayDialogue: false, soundEffects: true,
};

function seedState(prefs, extra = {}) {
  return {
    version: 2,
    profiles: [{
      id: 'p1', name: 'Teste', avatar: '🙂', photo: null, ageGroup: extra.ageGroup ?? 'adults',
      xp: extra.xp ?? 40, weeklyXp: 20, weekId: '2026-W01', streak: 2, hearts: 5, maxHearts: 5,
      completedLessons: [], learnedChunks: [], tutorialSeen: true, level: 'A1',
      updatedAt: Date.now(), createdAt: Date.now() - 86400000, prefs,
    }],
    activeProfileId: 'p1',
    settings: { muted: extra.muted ?? false, prefs, prefsUpdatedAt: Date.now() },
  };
}

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

async function newSeededPage(prefs, { viewport = { width: 390, height: 844 }, colorScheme = 'light', extra = {} } = {}) {
  const ctx = await browser.newContext({ viewport, colorScheme });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  const state = seedState(prefs, extra);
  await page.addInitScript((s) => { if (!localStorage.getItem('duo-learn:v2')) localStorage.setItem('duo-learn:v2', JSON.stringify(s)); }, state);
  await page.goto(BASE);
  await page.waitForTimeout(600);
  return { ctx, page };
}

async function shot(page, name) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) problems.push(`${name}: overflow horizontal de ${overflow}px`);
  await page.screenshot({ path: new URL(`../shots/${name}.png`, import.meta.url).pathname });
  console.log(`📸 ${name}${overflow > 1 ? ` (overflow ${overflow}px!)` : ''}`);
}

const click = (page, text) => page.getByRole('button', { name: text, exact: false }).first().click();

async function contrastOf(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const lum = (rgb) => {
      const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map((v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    let bg = 'rgb(255,255,255)';
    let node = el;
    while (node) {
      const c = getComputedStyle(node).backgroundColor;
      if (c && !c.endsWith(', 0)') && c !== 'transparent') { bg = c; break; }
      node = node.parentElement;
    }
    const fg = getComputedStyle(el).color;
    const [l1, l2] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    return Math.round(((l1 + 0.05) / (l2 + 0.05)) * 100) / 100;
  }, selector);
}

async function startFirstLesson(page) {
  // Nó da primeira lição na trilha
  await page.getByRole('button', { name: /Pedir um lanche|Um amigo na escola|Na farmácia|A música nova/ }).first().click();
  await page.waitForTimeout(400);
}

async function toTranscript(page) {
  await click(page, 'Começar ouvindo');
  await page.waitForTimeout(350);
  const bodyBefore = await page.locator('main').innerText();
  await click(page, 'Revelar o texto');
  await page.waitForTimeout(350);
  return bodyBefore;
}

// ---------- 1. Escuro + verde + fonte máxima: lição completa (Adultos) ----------
{
  const prefs = { ...BASE_PREFS, theme: 'dark', accent: 'verde', fontStep: 4 };
  const { ctx, page } = await newSeededPage(prefs);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'tema escuro aplicado');
  check(await page.evaluate(() => document.documentElement.dataset.accent) === 'verde', 'destaque verde aplicado');
  const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  check(fs >= 21.5, `fonte máxima adultos = ${fs}px`);
  const cBody = await contrastOf(page, 'main h1');
  check(cBody >= 4.5, `contraste texto principal escuro = ${cBody}`);
  await shot(page, 'v21-dark-home-fontmax');
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(400);
  await shot(page, 'v21-dark-profile-settings');
  const cMuted = await contrastOf(page, 'section p.text-slate-500, section .text-slate-500');
  check(cMuted >= 4.5, `contraste texto secundário escuro = ${cMuted}`);
  await page.getByRole('button', { name: /Trilha/ }).click();
  await page.waitForTimeout(300);
  await startFirstLesson(page);
  await shot(page, 'v21-dark-lesson-intro-fontmax');
  const before = await toTranscript(page);
  check(!before.includes("I'd like a cheese"), 'escuta sem texto não vaza transcrição (escuro)');
  await shot(page, 'v21-dark-transcript-fontmax');
  await click(page, 'Vamos praticar');
  await page.waitForTimeout(350);
  await page.getByRole('radio', { name: 'Opção: Um café' }).click(); // erra de propósito
  await click(page, 'Verificar');
  await page.waitForTimeout(350);
  const footer = await page.locator('footer').innerText();
  check(footer.includes('Resposta certa'), 'feedback de erro no escuro');
  const cFb = await contrastOf(page, 'footer p');
  check(cFb >= 4.5, `contraste feedback erro escuro = ${cFb}`);
  await shot(page, 'v21-dark-feedback-wrong-fontmax');
  await click(page, 'Continuar');
  await page.waitForTimeout(300);
  // completa o restante
  const steps = [
    async () => page.getByRole('radio', { name: "Completar com I'd" }).click(),
    async () => { for (const w of ["I'd", 'like', 'a', 'cheese', 'sandwich', 'please']) await page.getByRole('button', { name: `Usar a palavra ${w}`, exact: true }).click(); },
    async () => page.getByLabel('Sua resposta em inglês').fill('Can I have an orange juice'),
    async () => {
      const t = page.getByRole('button', { name: /Não posso falar agora/ });
      if (await t.count()) await t.click();
      await page.getByLabel('Digite a frase em inglês').fill('How much is it');
    },
    async () => page.getByRole('radio', { name: 'Opção: Um suco de laranja' }).click(), // revisão do erro
  ];
  for (const step of steps) {
    await step();
    await click(page, 'Verificar');
    await page.waitForTimeout(300);
    await click(page, 'Continuar');
    await page.waitForTimeout(300);
  }
  await shot(page, 'v21-dark-tip-fontmax');
  await click(page, 'Entendi, minha vez');
  await page.waitForTimeout(300);
  await page.getByLabel('Sua produção em inglês').fill("I'd like a coffee, please. How much is it?");
  await click(page, 'Verificar');
  await page.waitForTimeout(500);
  check((await page.locator('main').innerText()).includes('concluída'), 'lição completa no escuro fonte máxima');
  await shot(page, 'v21-dark-done-fontmax');
  await ctx.close();
}

// ---------- 2. Claro + fonte mínima ----------
{
  const prefs = { ...BASE_PREFS, theme: 'light', accent: 'rosa', fontStep: 0 };
  const { ctx, page } = await newSeededPage(prefs);
  const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  check(fs === 14, `fonte mínima adultos = ${fs}px`);
  const cBody = await contrastOf(page, 'main p, main h1, main h2');
  check(cBody >= 4.5, `contraste texto principal claro = ${cBody}`);
  await shot(page, 'v21-light-home-fontmin');
  await startFirstLesson(page);
  await toTranscript(page);
  await shot(page, 'v21-light-transcript-fontmin');
  await ctx.close();
}

// ---------- 3. Modos de leitura ----------
for (const mode of ['english', 'hidden-translation', 'listen-read', 'bilingual']) {
  const prefs = { ...BASE_PREFS, theme: 'light', readingMode: mode };
  const { ctx, page } = await newSeededPage(prefs);
  await startFirstLesson(page);
  const before = await toTranscript(page);
  check(!before.includes('sanduíche') && !before.includes("I'd like a cheese"), `modo ${mode}: escuta sem texto preservada`);
  const main = await page.locator('main').innerText();
  if (mode === 'english') check(!/sanduíche|suco/i.test(main), 'modo só inglês: sem tradução na transcrição');
  if (mode === 'bilingual') check(/sanduíche|suco/i.test(main), 'modo bilíngue: tradução visível');
  if (mode === 'listen-read') {
    check(main.includes('Ouvir acompanhando'), 'modo ouvir e ler: botão de acompanhar');
    check(/sanduíche|suco/i.test(main), 'modo ouvir e ler: tradução visível');
  }
  if (mode === 'hidden-translation') {
    check(main.includes('Toque para ver a tradução'), 'modo escondida: convite para revelar');
    check(!/sanduíche de queijo/i.test(main), 'modo escondida: tradução oculta antes do toque');
    await page.getByRole('button', { name: /Revelar a tradução/ }).first().click();
    await page.waitForTimeout(300);
    const after = await page.locator('main').innerText();
    check(after.includes('Oi! O que você queria?'), 'modo escondida: toque revela a tradução');
  }
  await shot(page, `v21-reading-${mode}`);
  await ctx.close();
}

// ---------- 4. Ajustes pela tela + persistência ----------
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS });
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: /Tema:/ }).click();
  await page.waitForTimeout(300);
  await shot(page, 'v21-settings-theme-sheet');
  await page.getByRole('button', { name: /^Escuro/ }).click();
  await page.waitForTimeout(300);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'troca de tema pela folha aplica na hora');
  await page.getByRole('button', { name: 'Aumentar a fonte' }).click();
  await page.getByRole('button', { name: 'Aumentar a fonte' }).click();
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: /Modo de leitura:/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /Tradução escondida/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /Velocidade da voz:/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /^Devagar/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('switch', { name: 'Contraste reforçado' }).click();
  await page.waitForTimeout(250);
  await shot(page, 'v21-settings-after-changes');
  await page.reload();
  await page.waitForTimeout(700);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  const p = saved.profiles[0].prefs;
  check(p.theme === 'dark' && p.fontStep === 3 && p.readingMode === 'hidden-translation' && p.voiceRate === 0.9 && p.highContrast === true,
    `preferências persistem após recarregar (${JSON.stringify(p)})`);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'tema escuro continua após recarregar');
  check(await page.evaluate(() => document.documentElement.dataset.contrast) === 'high', 'contraste reforçado continua após recarregar');
  await ctx.close();
}

// ---------- 5. Seguir o aparelho reage à troca do sistema ----------
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS, theme: 'system' }, { colorScheme: 'dark' });
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'sistema escuro → app escuro');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForTimeout(400);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', 'sistema vira claro → app acompanha sem recarregar');
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.waitForTimeout(400);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'sistema volta ao escuro → app acompanha');
  check(await page.evaluate(() => document.documentElement.dataset.motion) === 'reduce', 'reduzir animações do sistema respeitado');
  await ctx.close();
}

// ---------- 6. Migração v2.0 (sem prefs) + 60+ fonte máxima paisagem + desktop escuro ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => problems.push(`migração pageerror: ${e.message}`));
  const v20 = {
    version: 2,
    profiles: [{ id: 'p1', name: 'Eder', ageGroup: 'adults', xp: 340, completedLessons: ['adults-01'], tutorialSeen: true, updatedAt: 123 }],
    activeProfileId: 'p1',
    settings: { muted: true },
  };
  await page.addInitScript((s) => localStorage.setItem('duo-learn:v2', JSON.stringify(s)), v20);
  await page.goto(BASE);
  await page.waitForTimeout(700);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(saved.profiles[0].xp === 340 && saved.settings.muted === true, 'migração v2.0 preserva XP e mudo');
  check(saved.profiles[0].prefs && saved.profiles[0].prefs.theme === 'system', 'migração v2.0 ganha preferências padrão');
  await shot(page, 'v21-migration-v20');
  await ctx.close();
}
{
  const prefs = { ...BASE_PREFS, theme: 'dark', fontStep: 4 };
  const { ctx, page } = await newSeededPage(prefs, { viewport: { width: 844, height: 390 }, extra: { ageGroup: 'seniors' } });
  const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  check(fs === 27.5, `60+ fonte máxima = ${fs}px`);
  await page.getByRole('button', { name: /Na farmácia/ }).first().click();
  await page.waitForTimeout(400);
  await toTranscript(page);
  await shot(page, 'v21-seniors-dark-landscape-fontmax');
  const btn = page.getByRole('button', { name: /Vamos praticar/ });
  const box = await btn.boundingBox();
  check(box && box.y + box.height <= 390 + 1, 'botão principal visível em paisagem 60+ fonte máxima');
  await ctx.close();
}
{
  const prefs = { ...BASE_PREFS, theme: 'dark', accent: 'azul', fontStep: 2 };
  const { ctx, page } = await newSeededPage(prefs, { viewport: { width: 1280, height: 800 } });
  await shot(page, 'v21-desktop-dark');
  await page.getByRole('button', { name: /Ranking/ }).click();
  await page.waitForTimeout(400);
  await shot(page, 'v21-desktop-dark-ranking');
  await ctx.close();
}

await browser.close();
console.log('\n' + notes.join('\n'));
if (problems.length) {
  console.log(`\n✘ ${problems.length} problema(s):`);
  for (const p of problems) console.log(' - ' + p);
  process.exit(1);
}
console.log(`\n✔ playtest v2.1 OK (${notes.length} verificações)`);
