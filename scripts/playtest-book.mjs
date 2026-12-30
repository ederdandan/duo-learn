// Playtest v2.2: tema Livro (papel sépia, serifada de leitura).
// Uso: npm run build && npx vite preview --port 4173 & node scripts/playtest-book.mjs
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
  theme: 'book', accent: 'roxo', fontStep: 1, readingMode: 'bilingual',
  voiceRate: 1, motion: 'system', highContrast: false, autoplayDialogue: false, soundEffects: true,
};

function seedState(prefs, extra = {}) {
  return {
    version: 2,
    profiles: [{
      id: 'p1', name: 'Teste', avatar: '🙂', photo: null, ageGroup: extra.ageGroup ?? 'adults',
      xp: extra.xp ?? 40, weeklyXp: 20, weekId: '2026-W01', streak: 2, hearts: 5, maxHearts: 5,
      completedLessons: extra.completedLessons ?? [], learnedChunks: [], tutorialSeen: true, level: 'A1',
      updatedAt: Date.now(), createdAt: Date.now() - 86400000, prefs,
    }],
    activeProfileId: 'p1',
    settings: { muted: false, prefs, prefsUpdatedAt: Date.now() },
  };
}

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

async function newSeededPage(prefs, { viewport = { width: 390, height: 844 }, extra = {} } = {}) {
  const ctx = await browser.newContext({ viewport });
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

async function toTranscript(page) {
  await page.getByRole('button', { name: /Pedir um lanche|Na farmácia/ }).first().click();
  await page.waitForTimeout(400);
  await click(page, 'Começar ouvindo');
  await page.waitForTimeout(350);
  const before = await page.locator('main').innerText();
  await click(page, 'Revelar o texto');
  await page.waitForTimeout(350);
  return before;
}

// ---------- 1. Livro: lição completa (Adultos), contraste e serifada ----------
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS });
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'book', 'tema Livro aplicado');
  const cBody = await contrastOf(page, 'main h1');
  check(cBody >= 7, `contraste texto principal Livro = ${cBody} (mirar ≥7)`);
  const cBrand = await contrastOf(page, 'main .text-brand-600');
  check(cBrand >= 4.5, `contraste rótulo de destaque no papel = ${cBrand}`);
  await shot(page, 'v22-book-home');
  await page.getByRole('button', { name: /Pedir um lanche/ }).first().click();
  await page.waitForTimeout(400);
  await shot(page, 'v22-book-lesson-intro');
  await click(page, 'Começar ouvindo');
  await page.waitForTimeout(350);
  const before = await page.locator('main').innerText();
  check(!before.includes("I'd like a cheese"), 'escuta sem texto não vaza transcrição (Livro)');
  await shot(page, 'v22-book-listen');
  await click(page, 'Revelar o texto');
  await page.waitForTimeout(350);
  const serif = await page.evaluate(() => {
    const el = document.querySelector('.reading-text');
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { font: cs.fontFamily, lh: parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) };
  });
  check(serif && /Georgia|Palatino|serif/i.test(serif.font), `diálogo em serifada (${serif?.font})`);
  check(serif && serif.lh >= 1.6, `linha de leitura espaçada (${serif?.lh?.toFixed(2)})`);
  const cLine = await contrastOf(page, '.reading-text');
  check(cLine >= 7, `contraste fala do diálogo no papel = ${cLine}`);
  const cPt = await contrastOf(page, '.reading-text.text-slate-500');
  check(cPt >= 4.5, `contraste tradução no papel = ${cPt}`);
  await shot(page, 'v22-book-transcript');
  await click(page, 'Vamos praticar');
  await page.waitForTimeout(350);
  await page.getByRole('radio', { name: 'Opção: Um café' }).click(); // erra de propósito
  await click(page, 'Verificar');
  await page.waitForTimeout(350);
  check((await page.locator('footer').innerText()).includes('Resposta certa'), 'feedback de erro no Livro');
  const cFb = await contrastOf(page, 'footer p');
  check(cFb >= 4.5, `contraste feedback erro Livro = ${cFb}`);
  await shot(page, 'v22-book-feedback-wrong');
  await click(page, 'Continuar');
  await page.waitForTimeout(300);
  const steps = [
    async () => page.getByRole('radio', { name: "Completar com I'd" }).click(),
    async () => { for (const w of ["I'd", 'like', 'a', 'cheese', 'sandwich', 'please']) await page.getByRole('button', { name: `Usar a palavra ${w}`, exact: true }).click(); },
    async () => page.getByLabel('Sua resposta em inglês').fill('Can I have an orange juice'),
    async () => {
      const t = page.getByRole('button', { name: /Não posso falar agora/ });
      if (await t.count()) await t.click();
      await page.getByLabel('Digite a frase em inglês').fill('How much is it');
    },
    async () => page.getByRole('radio', { name: 'Opção: Um suco de laranja' }).click(),
  ];
  for (const step of steps) {
    await step();
    await click(page, 'Verificar');
    await page.waitForTimeout(300);
    await click(page, 'Continuar');
    await page.waitForTimeout(300);
  }
  await shot(page, 'v22-book-tip');
  await click(page, 'Entendi, minha vez');
  await page.waitForTimeout(300);
  await page.getByLabel('Sua produção em inglês').fill("I'd like a coffee, please. How much is it?");
  await click(page, 'Verificar');
  await page.waitForTimeout(500);
  check((await page.locator('main').innerText()).includes('concluída'), 'lição completa no tema Livro');
  await shot(page, 'v22-book-done');
  await ctx.close();
}

// ---------- 2. Modos de leitura no Livro + contraste reforçado ----------
for (const mode of ['hidden-translation', 'listen-read', 'english']) {
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS, readingMode: mode });
  const before = await toTranscript(page);
  check(!before.includes("I'd like a cheese"), `Livro + ${mode}: escuta sem texto preservada`);
  const main = await page.locator('main').innerText();
  if (mode === 'hidden-translation') {
    check(main.includes('Toque para ver a tradução'), 'Livro + escondida: convite para revelar');
    await page.getByRole('button', { name: /Revelar a tradução/ }).first().click();
    await page.waitForTimeout(300);
    check((await page.locator('main').innerText()).includes('Oi! O que você queria?'), 'Livro + escondida: toque revela');
  }
  if (mode === 'listen-read') check(main.includes('Ouvir acompanhando'), 'Livro + ouvir e ler: botão de acompanhar');
  if (mode === 'english') check(!/sanduíche|suco/i.test(main), 'Livro + só inglês: sem tradução');
  await shot(page, `v22-book-reading-${mode}`);
  await ctx.close();
}
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS, highContrast: true });
  await toTranscript(page);
  const c = await contrastOf(page, '.reading-text.text-slate-500');
  check(c >= 7, `Livro + contraste reforçado: tradução = ${c} (papel continua)`);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'book', 'contraste reforçado não troca o tema');
  await shot(page, 'v22-book-high-contrast');
  await ctx.close();
}

// ---------- 3. Escolher Livro nos Ajustes, persistir, trocar sem resíduo ----------
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS, theme: 'dark', xp: 340 }, { extra: { xp: 340 } });
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(400);
  check((await page.locator('body').innerText()).includes('2.2.0'), 'versão 2.2.0 visível no Perfil');
  await page.getByRole('button', { name: /Tema:/ }).click();
  await page.waitForTimeout(300);
  await shot(page, 'v22-settings-theme-sheet');
  await page.getByRole('button', { name: /^Livro/ }).click();
  await page.waitForTimeout(300);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'book', 'escolher Livro na folha aplica na hora');
  await shot(page, 'v22-settings-book');
  await page.reload();
  await page.waitForTimeout(700);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('duo-learn:v2')));
  check(saved.profiles[0].prefs.theme === 'book' && saved.profiles[0].xp === 340,
    'Livro persiste após recarregar e XP da v2.1 é preservado');
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'book', 'Livro continua após recarregar');
  // Livro → escuro → claro sem resíduo de papel/serifada
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(350);
  await page.getByRole('button', { name: /Tema:/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /^Escuro/ }).click();
  await page.waitForTimeout(300);
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark' && darkBg === 'rgb(11, 18, 32)',
    `Livro→escuro sem resíduo de papel (${darkBg})`);
  await page.getByRole('button', { name: /Tema:/ }).click();
  await page.waitForTimeout(250);
  await page.getByRole('button', { name: /^Claro/ }).click();
  await page.waitForTimeout(300);
  const lightBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'light' && lightBg !== 'rgb(246, 236, 217)',
    `escuro→claro sem resíduo (${lightBg})`);
  await ctx.close();
}

// ---------- 4. 60+ fonte máxima paisagem + desktop ----------
{
  const { ctx, page } = await newSeededPage(
    { ...BASE_PREFS, fontStep: 4 },
    { viewport: { width: 844, height: 390 }, extra: { ageGroup: 'seniors' } },
  );
  const fs = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  check(fs === 27.5, `60+ fonte máxima no Livro = ${fs}px`);
  await toTranscript(page);
  await shot(page, 'v22-book-seniors-landscape-fontmax');
  const box = await page.getByRole('button', { name: /Vamos praticar/ }).boundingBox();
  check(box && box.y + box.height <= 390 + 1, 'botão principal visível em paisagem 60+ Livro fonte máxima');
  await ctx.close();
}
{
  const { ctx, page } = await newSeededPage({ ...BASE_PREFS, fontStep: 2 }, { viewport: { width: 1280, height: 800 } });
  await shot(page, 'v22-book-desktop');
  await toTranscript(page);
  await shot(page, 'v22-book-desktop-transcript');
  await ctx.close();
}

await browser.close();
console.log('\n' + notes.join('\n'));
if (problems.length) {
  console.log(`\n✘ ${problems.length} problema(s):`);
  for (const p of problems) console.log(' - ' + p);
  process.exit(1);
}
console.log(`\n✔ playtest tema Livro OK (${notes.length} verificações)`);
