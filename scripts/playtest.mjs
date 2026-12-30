// Playtest headless: joga 1 lição completa por trilha (390×844) +
// desktop e paisagem, com screenshots em shots/. Uso:
//   npm run build && npx vite preview --port 4173 &
//   node scripts/playtest.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
const EXE = process.env.CHROME_PATH ?? `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
mkdirSync(new URL('../shots', import.meta.url), { recursive: true });

const TRACKS = [
  {
    id: 'kids', label: 'Crianças',
    comp: 'Um cachorro', gap: 'Can', bank: ['This', 'is', 'my', 'dog'],
    listen: 'Can I play', speak: "Let's go", production: 'This is my cat. Can I play?',
  },
  {
    id: 'teens', label: 'Adolescentes',
    comp: 'O link da música', gap: 'heard', bank: ['Send', 'me', 'the', 'link'],
    listen: "It's so good", speak: 'Have you heard the new song',
    production: "Have you heard the new song? It's so good! Send me the link!",
  },
  {
    id: 'adults', label: 'Adultos', wrongFirst: 'Um café',
    comp: 'Um suco de laranja', gap: "I'd", bank: ['Can', 'I', 'have', 'an', 'orange', 'juice'],
    listen: 'How much is it', speak: "I'd like a cheese sandwich, please",
    production: "I'd like a coffee, please. How much is it?",
  },
  {
    id: 'seniors', label: '60+',
    comp: 'Duas vezes', gap: 'twice', bank: ['I', 'need', 'my', 'medicine'],
    listen: 'Can you help me', speak: "I can't read this",
    production: 'Hello. I need my medicine, please. Can you help me?',
  },
];

const problems = [];
async function shot(page, name) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) problems.push(`${name}: overflow horizontal de ${overflow}px`);
  await page.screenshot({ path: new URL(`../shots/${name}.png`, import.meta.url).pathname });
  console.log(`📸 ${name}${overflow > 1 ? ` (overflow ${overflow}px!)` : ''}`);
}

async function clickText(page, text) {
  await page.getByRole('button', { name: text, exact: false }).first().click();
}

async function answerExercise(page, track, kind) {
  if (kind === 'comp') {
    await page.getByRole('radio', { name: `Opção: ${track.comp}` }).click();
  } else if (kind === 'gap') {
    await page.getByRole('radio', { name: `Completar com ${track.gap}` }).click();
  } else if (kind === 'bank') {
    for (const w of track.bank) await page.getByRole('button', { name: `Usar a palavra ${w}`, exact: true }).click();
  } else if (kind === 'listen') {
    await page.getByLabel('Sua resposta em inglês').fill(track.listen);
  } else if (kind === 'speak') {
    const toggle = page.getByRole('button', { name: /Não posso falar agora/ });
    if (await toggle.count()) await toggle.click();
    await page.getByLabel('Digite a frase em inglês').fill(track.speak);
  }
  await clickText(page, 'Verificar');
  await page.waitForTimeout(250);
  const feedback = await page.locator('footer').innerText();
  if (!feedback.includes('Muito bem')) problems.push(`${track.id}/${kind}: feedback inesperado: ${feedback.slice(0, 80)}`);
  await clickText(page, 'Continuar');
  await page.waitForTimeout(250);
}

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

for (const track of TRACKS) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`${track.id} console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`${track.id} pageerror: ${e.message}`));
  await page.goto(BASE);
  await page.waitForTimeout(600);
  if (track.id === 'kids') await shot(page, '01-primeira-tela-390');
  await clickText(page, 'Jogar como visitante');
  await page.getByRole('button', { name: new RegExp(track.label.replace('+', '\\+')) }).click();
  await clickText(page, 'Continuar');
  await clickText(page, 'Começar a jogar');
  await page.waitForTimeout(400);
  if (track.id === 'kids') await shot(page, '02-trilha-com-tutorial-390');
  await clickText(page, 'Entendi, vamos jogar');
  if (track.id === 'adults') await shot(page, '03-trilha-licao-atual-390');
  await page.getByRole('button', { name: /Começar a 1ª lição/ }).click();
  await page.waitForTimeout(400);
  await shot(page, `${track.id}-intro`);
  await clickText(page, 'Começar ouvindo');
  await page.waitForTimeout(300);
  await shot(page, `${track.id}-escuta-sem-texto`);
  await clickText(page, 'Revelar o texto');
  await page.waitForTimeout(300);
  await shot(page, `${track.id}-transcricao`);
  await clickText(page, 'Vamos praticar');
  await page.waitForTimeout(300);

  if (track.wrongFirst) {
    await page.getByRole('radio', { name: `Opção: ${track.wrongFirst}` }).click();
    await clickText(page, 'Verificar');
    await page.waitForTimeout(300);
    await shot(page, `${track.id}-erro-feedback`);
    const fb = await page.locator('footer').innerText();
    if (!fb.includes('Resposta certa')) problems.push('adults: feedback de erro não mostrou a resposta');
    await clickText(page, 'Continuar');
    await page.waitForTimeout(300);
    for (const kind of ['gap', 'bank', 'listen', 'speak', 'comp']) await answerExercise(page, track, kind);
  } else {
    for (const kind of ['comp', 'gap', 'bank', 'listen', 'speak']) {
      if (kind === 'bank') await shot(page, `${track.id}-pratica`);
      await answerExercise(page, track, kind);
    }
  }

  // micro-dica
  await page.waitForTimeout(300);
  const tip = await page.locator('main').innerText();
  if (!tip.toLowerCase().includes('micro-dica')) problems.push(`${track.id}: não chegou na micro-dica`);
  await shot(page, `${track.id}-dica`);
  await clickText(page, 'Entendi, minha vez');
  await page.waitForTimeout(300);
  await page.getByLabel('Sua produção em inglês').fill(track.production);
  await shot(page, `${track.id}-producao`);
  await clickText(page, 'Verificar');
  await page.waitForTimeout(500);
  const final = await page.locator('main').innerText();
  if (!final.includes('Lição concluída')) problems.push(`${track.id}: tela final inesperada: ${final.slice(0, 120)}`);
  if (!final.includes('Blocos que você aprendeu')) problems.push(`${track.id}: final sem chunks`);
  await shot(page, `${track.id}-final`);
  await clickText(page, 'Continuar');
  await page.waitForTimeout(400);

  // treino sob demanda libera depois da lição
  if (track.id === 'adults') {
    await page.getByRole('button', { name: /Treino sob demanda/ }).click();
    await page.waitForTimeout(400);
    await shot(page, 'adults-treino-sob-demanda');
    await page.getByRole('button', { name: 'Sair', exact: true }).click();
    await page.waitForTimeout(300);
    // ranking por trilha + perfil com versão
    await page.getByRole('button', { name: /Ranking/ }).click();
    await page.waitForTimeout(300);
    await shot(page, 'adults-ranking-por-trilha');
    await page.getByRole('button', { name: /Perfil/ }).click();
    await page.waitForTimeout(300);
    const profile = await page.locator('main').innerText();
    if (!profile.includes('2.0.0')) problems.push('perfil sem versão 2.0.0');
    if (!profile.toLowerCase().includes('buscar atualização')) problems.push('perfil sem botão de atualização');
    await shot(page, 'adults-perfil');
  }
  // estado salvo?
  const saved = await page.evaluate(() => localStorage.getItem('duo-learn:v2'));
  if (!saved || !saved.includes('completedLessons')) problems.push(`${track.id}: progresso não salvo em duo-learn:v2`);
  await ctx.close();
  console.log(`✔ trilha ${track.id} jogada até o fim`);
}

// Desktop + paisagem
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(BASE);
  await page.waitForTimeout(600);
  await shot(page, 'desktop-primeira-tela');
  await clickText(page, 'Jogar como visitante');
  await page.getByRole('button', { name: /Adultos/ }).click();
  await clickText(page, 'Continuar');
  await clickText(page, 'Começar a jogar');
  await page.waitForTimeout(400);
  await clickText(page, 'Entendi, vamos jogar');
  await shot(page, 'desktop-trilha');
  await page.getByRole('button', { name: /Começar a 1ª lição/ }).click();
  await page.waitForTimeout(400);
  await shot(page, 'desktop-licao');
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 } });
  const page = await ctx.newPage();
  await page.goto(BASE);
  await page.waitForTimeout(600);
  await clickText(page, 'Jogar como visitante');
  await page.getByRole('button', { name: /60\+/ }).click();
  await clickText(page, 'Continuar');
  await clickText(page, 'Começar a jogar');
  await page.waitForTimeout(400);
  await clickText(page, 'Entendi, vamos jogar');
  await page.getByRole('button', { name: /Começar a 1ª lição/ }).click();
  await page.waitForTimeout(400);
  await clickText(page, 'Começar ouvindo');
  await page.waitForTimeout(300);
  await shot(page, 'paisagem-60-escuta');
  await ctx.close();
}

await browser.close();
if (problems.length) {
  console.error(`\n${problems.length} problema(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nPlaytest OK ✔');
