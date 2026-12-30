// Playtest v2.3: qualidade/seleção de voz TTS (feedback do Eder: áudio robótico).
// Injeta um speechSynthesis falso com vozes controláveis e registra cada fala
// (texto, voz, taxa, pitch) para provar ranking, voiceschanged, diálogo com
// duas vozes, pitch sutil, persistência da escolha e fallback.
// Uso: npm run build && npx vite preview --port 4173 & node scripts/playtest-voice.mjs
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
  theme: 'system', accent: 'roxo', fontStep: 1, readingMode: 'listen-read',
  voiceRate: 1, voiceURI: null, motion: 'system', highContrast: false,
  autoplayDialogue: false, soundEffects: true,
};

function seedState(prefs, extra = {}) {
  return {
    version: 2,
    profiles: [{
      id: 'p1', name: 'Teste', avatar: '🙂', photo: null, ageGroup: extra.ageGroup ?? 'adults',
      xp: 40, weeklyXp: 20, weekId: '2026-W01', streak: 2, hearts: 5, maxHearts: 5,
      completedLessons: [], learnedChunks: [], tutorialSeen: true, level: 'A1',
      updatedAt: Date.now(), createdAt: Date.now() - 86400000, prefs,
    }],
    activeProfileId: 'p1',
    settings: { muted: extra.muted ?? false, prefs, prefsUpdatedAt: Date.now() },
  };
}

const V = (name, lang) => ({ name, lang, voiceURI: `${name}|${lang}`, localService: true, default: false });
const COMPACT = V('English (United States) Compact', 'en-US');
const PT = V('Google português do Brasil', 'pt-BR');
const ARIA = V('Microsoft Aria Online (Natural) - English (United States)', 'en-US');
const GUY = V('Microsoft Guy Online (Natural) - English (United States)', 'en-US');
const SAMANTHA = V('Samantha', 'en-US');
const DANIEL = V('Daniel', 'en-GB');
const FULL = [COMPACT, PT, SAMANTHA, DANIEL, GUY, ARIA]; // boas por último de propósito

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

async function newPage(prefs, voices, { extra = {}, viewport = { width: 390, height: 844 } } = {}) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  const state = seedState(prefs, extra);
  await page.addInitScript((s) => {
    if (!localStorage.getItem('duo-learn:v2')) localStorage.setItem('duo-learn:v2', JSON.stringify(s));
  }, state);
  await page.addInitScript((initialVoices) => {
    let voices = initialVoices;
    const listeners = new Set();
    window.__spoken = [];
    window.__setVoices = (list) => {
      voices = list;
      listeners.forEach((fn) => fn());
    };
    class FakeUtterance {
      constructor(text) { this.text = text; this.lang = ''; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; }
    }
    window.SpeechSynthesisUtterance = FakeUtterance;
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => voices,
        speak: (u) => {
          window.__spoken.push({ text: u.text, voice: u.voice?.name ?? null, rate: u.rate, pitch: u.pitch, volume: u.volume });
          setTimeout(() => u.onend?.(), 15);
        },
        cancel: () => {},
        addEventListener: (ev, fn) => { if (ev === 'voiceschanged') listeners.add(fn); },
        removeEventListener: (ev, fn) => { if (ev === 'voiceschanged') listeners.delete(fn); },
      },
    });
  }, voices);
  await page.goto(BASE);
  await page.waitForTimeout(700);
  return { ctx, page };
}

async function shot(page, name) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) problems.push(`${name}: overflow horizontal de ${overflow}px`);
  await page.screenshot({ path: new URL(`../shots/${name}.png`, import.meta.url).pathname });
  console.log(`📸 ${name}${overflow > 1 ? ` (overflow ${overflow}px!)` : ''}`);
}

const spoken = (page) => page.evaluate(() => window.__spoken);
async function openVoiceSheet(page) {
  await page.getByRole('button', { name: /Perfil/ }).click();
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: /Voz em inglês/ }).click();
  await page.waitForTimeout(400);
}

// ---------- 1. Só voz compacta → aviso; voiceschanged traz vozes boas → troca ----------
{
  const { ctx, page } = await newPage(BASE_PREFS, [COMPACT, PT]);
  await openVoiceSheet(page);
  let body = await page.locator('body').innerText();
  check(body.includes('só tem voz básica'), 'aviso honesto quando só há voz compacta');
  check(body.includes('Serviços de fala do Google') && body.includes('Conteúdo falado'), 'orientação Android + iPhone no aviso');
  check(body.includes('Automática (melhor do aparelho)'), 'opção automática presente');
  await shot(page, 'v23-voice-low-quality');
  // Vozes boas chegam depois (voiceschanged): automática tem que trocar pra Aria.
  await page.evaluate((list) => window.__setVoices(list), FULL);
  await page.waitForTimeout(400);
  body = await page.locator('body').innerText();
  check(body.includes('Agora usando: Aria (natural)'), 'voiceschanged troca a automática pra melhor voz');
  check(!body.includes('só tem voz básica'), 'aviso some quando chega voz boa');
  check(body.includes('Google — inglês dos EUA') === false, 'lista só com vozes do aparelho (sem inventar)');
  await shot(page, 'v23-voice-sheet');
  // Exemplo da Aria toca com a voz certa.
  await page.getByRole('button', { name: /Ouvir exemplo da voz Aria/ }).click();
  await page.waitForTimeout(300);
  const s = await spoken(page);
  check(s.at(-1)?.voice?.includes('Aria') && s.at(-1)?.text.includes("Let's learn English"), 'exemplo toca na voz Aria');
  await ctx.close();
}

// ---------- 2. Escolher voz persiste; diálogo usa duas vozes, pitch sutil ----------
{
  const { ctx, page } = await newPage(BASE_PREFS, FULL);
  await openVoiceSheet(page);
  await page.getByRole('button', { name: /^Daniel/ }).click();
  await page.waitForTimeout(300);
  await page.reload();
  await page.waitForTimeout(700);
  await openVoiceSheet(page);
  const body = await page.locator('body').innerText();
  check(body.includes('Daniel'), 'voz escolhida continua após recarregar');
  const pressed = await page.getByRole('button', { name: /^Daniel/ }).getAttribute('aria-pressed');
  check(pressed === 'true', 'Daniel marcado como escolhido após recarregar');
  await page.getByRole('button', { name: 'Fechar' }).click();
  // Volta pra trilha e joga o diálogo da primeira lição (falante A = Daniel).
  await page.getByRole('button', { name: /Trilha/ }).click();
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: /Pedir um lanche/ }).first().click();
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Começar ouvindo' }).click();
  await page.waitForTimeout(400);
  const before = await page.locator('main').innerText();
  check(!before.includes("I'd like a cheese"), 'escuta sem texto preservada');
  await page.evaluate(() => { window.__spoken = []; });
  await page.getByRole('button', { name: 'Ouvir a historinha' }).click();
  await page.waitForTimeout(4200);
  const s = await spoken(page);
  check(s.length >= 4, `diálogo falou ${s.length} trechos`);
  const voicesUsed = [...new Set(s.map((x) => x.voice))];
  check(voicesUsed.length === 2, `diálogo com duas vozes: ${voicesUsed.join(' + ')}`);
  check(s.every((x) => Math.abs(x.pitch - 1) <= 0.05), `pitch sutil no diálogo (${[...new Set(s.map((x) => x.pitch))].join('/')})`);
  check(s.every((x) => x.rate > 0.8 && x.rate < 1.05), `taxa do diálogo inteligível (${[...new Set(s.map((x) => x.rate.toFixed(2)))].join('/')})`);
  check(s.every((x) => x.volume === 1), 'volume máximo');
  await shot(page, 'v23-dialogue-two-voices');
  // Revela e toca numa fala: voz do falante, sem pitch distorcido.
  await page.getByRole('button', { name: /Ver o texto|Revelar o texto/ }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => { window.__spoken = []; });
  await page.getByRole('button', { name: /Ouvir a fala de/ }).first().click();
  await page.waitForTimeout(300);
  const line = (await spoken(page)).at(-1);
  check(!!line && Math.abs(line.pitch - 1) <= 0.05, 'fala avulsa da transcrição com pitch sutil');
  await ctx.close();
}

// ---------- 3. Voz salva que sumiu + nenhuma voz em inglês ----------
{
  const prefs = { ...BASE_PREFS, voiceURI: 'VozQueSumiu|en-US' };
  const { ctx, page } = await newPage(prefs, FULL);
  await openVoiceSheet(page);
  const body = await page.locator('body').innerText();
  check(body.includes('não está neste aparelho'), 'voz salva que sumiu avisa e cai pra automática');
  check(body.includes('Agora usando: Aria (natural)'), 'fallback usa a melhor voz');
  await ctx.close();
}
{
  const { ctx, page } = await newPage(BASE_PREFS, [PT]);
  await openVoiceSheet(page);
  const body = await page.locator('body').innerText();
  check(body.includes('Não encontrei nenhuma voz em inglês'), 'sem voz em inglês: aviso claro');
  check(body.includes('inglês dos Estados Unidos'), 'orientação de baixar voz presente');
  await shot(page, 'v23-voice-none');
  await ctx.close();
}

// ---------- 4. Mudo: exemplo toca (pedido explícito), lição não fala ----------
{
  const { ctx, page } = await newPage(BASE_PREFS, FULL, { extra: { muted: true } });
  await openVoiceSheet(page);
  await page.getByRole('button', { name: /Ouvir exemplo da voz automática/ }).click();
  await page.waitForTimeout(300);
  check((await spoken(page)).map((x) => x.text).join(' ').includes("Let's learn English"), 'exemplo nos Ajustes toca mesmo com som desligado');
  await page.getByRole('button', { name: 'Fechar' }).click();
  await page.getByRole('button', { name: /Trilha/ }).click();
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: /Pedir um lanche/ }).first().click();
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Começar ouvindo' }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => { window.__spoken = []; });
  await page.getByRole('button', { name: 'Ouvir a historinha' }).click();
  await page.waitForTimeout(600);
  check((await spoken(page)).length === 0, 'mudo continua mudo na lição');
  const body = await page.locator('main').innerText();
  check(body.includes("I'd like a cheese"), 'mudo libera a transcrição sem travar');
  await ctx.close();
}

await browser.close();
console.log(notes.join('\n'));
if (problems.length) {
  console.error(`\n✘ ${problems.length} problema(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`\nPlaytest de voz OK — ${notes.length} verificações ✔`);
