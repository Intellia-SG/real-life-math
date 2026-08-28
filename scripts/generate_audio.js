// scripts/generate_audio.js
//
// Pre-generates all known narration phrases as .mp3 files into
// public/assets/audio/ and writes src/utils/audioMap.js.
//
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── Load .env.local ────────────────────────────────────────────────────────
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY not set in .env.local');
  process.exit(1);
}

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

// ── Phrases to pre-generate ────────────────────────────────────────────────
// Every string here must exactly match the text passed to playNarration()
// in src/utils/narration.js, so audioMap.js lookups succeed at runtime.
// Generated from the segments actually fired by the app — keep this in
// sync whenever narration.js changes. Units are always spelled out in full
// ("centimeters", "square centimeters", "cubic centimeters") — never "cm",
// "cm²", "cm³", or "g" — so narration reads naturally instead of stumbling
// over symbols or abbreviations.
const phrases = [
  // WONDER — narrated text is built from each WONDER_QUESTIONS entry
  // (question + subtext), with symbols and units spelled out in full for speech.
  { text: "Hmm, I wonder! A 60 dollars jacket is 25 percent off. How much money do you save?", style: 'encouragement' },
  { text: "Percentages show up every time you shop — knowing them means you never overpay!", style: 'thinking' },
  { text: "Hmm, I wonder! A car travels 150 kilometers in 3 hours. What is its speed?", style: 'encouragement' },
  { text: "Speed is just a rate — distance shared out evenly over time!", style: 'thinking' },
  { text: "Hmm, I wonder! A bake shop buys cupcake supplies for 8 dollars and sells the batch for 20 dollars. What is the profit?", style: 'encouragement' },
  { text: "Every business — even a school bake sale — depends on tracking profit and loss!", style: 'thinking' },
  { text: "Hmm, I wonder! One store sells 5 apples for 2.50 dollars. Another sells 8 apples for 4.80 dollars. Which is the better deal?", style: 'encouragement' },
  { text: "Finding the unit price lets you compare any two deals fairly!", style: 'thinking' },
  { text: "Hmm, I wonder! Why do real engineers use rate, ratio, and percentage math to launch rockets and run businesses?", style: 'encouragement' },
  { text: "The exact same math from your classroom powers real missions — in space and on the sales floor!", style: 'thinking' },
  // STORY — Maya & Theo's Real-Life Math Challenge
  { text: "Maya and Theo just signed up for the school fair's Real-Life Math Challenge — three booths that test whether classroom math actually works out in the real world. First stop: the Shopping booth, where a 60 dollar jacket is on sale for 25 percent off. Before they can move on, they have to figure out the real price.", style: 'statement' },
  { text: "Ollie the owl swooped in with a secret: the exact same formulas from class are the tools people use every single day. A percentage tells you exactly how much you save on a sale. A rate tells you how fast something is moving. And profit versus loss tells a business owner whether they're actually making money. Twenty-five percent of sixty dollars is fifteen dollars, so that jacket really costs forty-five dollars.", style: 'statement' },
  { text: "Math shows up in more places than you'd think, said Ollie. At a shop, percentages find your discount. Running a stall, profit and loss show if you're earning money. And even launching a rocket depends on rate — distance divided by time. Whichever quest you're on, the trick is always the same: turn the real-world story into a math sentence, then solve it.", style: 'statement' },
  { text: "With the jacket's real price figured out, Maya and Theo raced off toward the market stall and the launch pad, ready to prove that real-life math is everywhere once you know how to look for it. Your turn now!", style: 'celebration' },
  // SIMULATE
  { text: "Mission one — Shopping! Tap to build each item's price in equal parts, and discover the sale price for yourself. Let's go!", style: 'statement' },
  { text: "Mission two — Business! Tap to fill each customer's order at your stall, and discover whether you made a profit or a loss.", style: 'statement' },
  { text: "Final mission — Space! Tap fuel cells to power every hour of the flight, and watch the total distance add up. You've got this!", style: 'statement' },
  // PRACTICE — correct / wrong feedback
  { text: "Excellent! You've got it!", style: 'encouragement' },
  { text: "Brilliant! Keep going!", style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember, turn the story into a math sentence first.", style: 'thinking' },
  { text: "Almost! Double-check your percent, rate, or profit calculation and try again.", style: 'thinking' },
  // PRACTICE — Boss Battle
  { text: "The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Real-Life Math Master trophy!", style: 'emphasis' },
  { text: "You defeated the boss! The Golden Real-Life Math Trophy is yours!", style: 'celebration' },
  // INTRO / reserved — not currently narrated on-screen, but pre-generated
  // for future use (e.g. if IntroScreen narration is wired in later).
  { text: "Let's go on a mission to solve real-life math, from the shop to outer space!", style: 'encouragement' },
];


// ── Helpers ───────────────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

// ── CLI args ──────────────────────────────────────────────────────────────
// node scripts/generate_audio.js --index 4
// node scripts/generate_audio.js --text "Hello there!" --style celebration
// node scripts/generate_audio.js --list                (show all phrases + indices)
function parseArgs() {
  const args = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--index') out.index = parseInt(args[++i], 10);
    if (args[i] === '--text') out.text = args[++i];
    if (args[i] === '--style') out.style = args[++i];
    if (args[i] === '--list') out.list = true;
  }
  return out;
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
      body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
    }
  );
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

// ── Main ──────────────────────────────────────────────────────────────────
(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const { index, text: cliText, style: cliStyle, list } = parseArgs();

  if (list) {
    phrases.forEach((p, i) => console.log(`[${i}] (${p.style}) ${p.text.slice(0, 70)}…`));
    return;
  }

  if (cliText) {
    const style = cliStyle || 'statement';
    const filename = `audio_${slugify(cliText)}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating single statement (${style}): "${cliText.slice(0, 60)}…"`);
    const buf = await generateAudio(cliText, style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    return;
  }

  if (Number.isInteger(index)) {
    const phrase = phrases[index];
    if (!phrase) {
      console.error(`❌  No phrase at index ${index}. Run with --list to see valid indices.`);
      return;
    }
    const filename = `audio_${slugify(phrase.text)}_${index}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    console.log(`🎙  Generating [${index}] ${phrase.style}: "${phrase.text.slice(0, 60)}…"`);
    const buf = await generateAudio(phrase.text, phrase.style);
    fs.writeFileSync(filePath, buf);
    console.log(`✅  Saved: public/assets/audio/${filename}`);
    console.log(`ℹ️   This single run does NOT rewrite audioMap.js — run without flags to regenerate the full map.`);
    return;
  }

  // No flags: full batch generation
  const audioMapEntries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `assets/audio/${filename}`;

    audioMapEntries.push([text, assetPath]);

    if (fs.existsSync(filePath)) {
      console.log(`⏭  Skipping (exists): ${filename}`);
      continue;
    }

    try {
      process.stdout.write(`🎙  Generating [${i + 1}/${phrases.length}] ${style}: "${text.slice(0, 48)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      console.log(`✓ ${filename}`);
      generated++;
      await new Promise((r) => setTimeout(r, 400));
    } catch (err) {
      console.error(`\n❌  Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js
// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.
// Run \`npm run generate-audio\` to regenerate.

export const audioMap = {
${audioMapEntries.map(([text, p]) => `  ${JSON.stringify(text)}: ${JSON.stringify(p)},`).join('\n')}
};
`;
  fs.writeFileSync(MAP_PATH, mapContent);

  console.log(`\n✅  Done. Generated ${generated} new files. audioMap.js updated (${audioMapEntries.length} entries).`);
})();
