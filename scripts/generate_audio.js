// scripts/generate_audio.js
// Pre-generates all narration phrases with Alice voice (Xb7hH8MSUJpSbSDYk0k2)
// into public/assets/audio/ and writes src/utils/audioMap.js.

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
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

const phrases = [
  // INTRO
  { text: "Welcome to Real-Life Math Quest! Join Maya, Theo, and Ollie the Owl as we solve shopping deals, market stall profits, and rocket launches using Grade 5 math!", style: 'encouragement' },
  // WONDER
  { text: "Hmm, I wonder! A sixty-dollar jacket at the school fair is twenty-five percent off. How much money do you save, and what do you pay?", style: 'question' },
  { text: "Percentages show up every time you shop. Knowing how to find twenty-five percent means you never overpay!", style: 'thinking' },
  { text: "Hmm, I wonder! Maya and Theo spend twenty dollars on lemonade and cupcake supplies, then sell thirty-two dollars worth of treats. Did they make a profit or a loss?", style: 'question' },
  { text: "Every real business tracks cost versus money earned so they know if they made a profit!", style: 'thinking' },
  { text: "Hmm, I wonder! A model rocket flies at forty kilometers per hour for three hours. How far does it travel?", style: 'question' },
  { text: "Speed is just distance each hour. Multiply speed by time to find the total distance!", style: 'thinking' },
  // STORY (3 Sections A, B, C)
  { text: "Section A: Smart Shopping and Percent Discounts. Maya and Theo arrive at the School Fair Gear Booth and spot a sixty-dollar jacket marked twenty-five percent off. Twenty-five percent means one quarter of the price, which is fifteen dollars off, so the jacket costs forty-five dollars!", style: 'statement' },
  { text: "Key takeaway: Find the discount amount first, then subtract from the original price. And compare unit prices so you always pick the better buy!", style: 'emphasis' },
  { text: "Section B: Market Stall Profit and Loss. Next, Maya and Theo open their Lemonade and Cupcake Stall. They spend twenty dollars on supplies and booth rent. Lemonade sells for three dollars and cupcakes sell for four dollars. When total sales beat total costs, you earn a profit!", style: 'statement' },
  { text: "Key takeaway: Profit equals total sales minus total costs. If costs are higher than sales, you have a loss!", style: 'emphasis' },
  { text: "Section C: Rocket Launch Speed, Distance, and Time. At the Science Fair Launchpad, Theo plans a rocket flight. Distance equals speed times time. Flying at forty kilometers per hour for three hours covers one hundred twenty kilometers!", style: 'statement' },
  { text: "Key takeaway: Multiply speed by time to find distance, or divide distance by speed or time to find the missing part. Now let's enter the Simulation Lab!", style: 'celebration' },
  // SIMULATE (3 Stations A, B, C + interactive feedback)
  { text: "Welcome to Station A: Fairground Gear Shop!", style: 'statement' },
  { text: "Select the matching item right from the shop shelf, calculate the percent discount or unit price, and check the customer's change!", style: 'instruction' },
  { text: "Welcome to Station B: Maya and Theo's Market Stall!", style: 'statement' },
  { text: "Tap the food items on the stall counter to fill each customer order, add up the bill, and compare revenue against your stall expenses!", style: 'instruction' },
  { text: "Welcome to Station C: Rocket Launchpad Control!", style: 'statement' },
  { text: "Pick your space target, choose the right rocket speed and flight hours to match the target distance, load the fuel cells, and launch!", style: 'instruction' },
  { text: "Great pick! Now work out the discount and sale price on the register.", style: 'encouragement' },
  { text: "Checkout complete! That receipt adds up perfectly.", style: 'celebration' },
  { text: "Order packed! Now check your register and figure out your profit or loss.", style: 'encouragement' },
  { text: "Great stall management! Your math ledger is spot on.", style: 'celebration' },
  { text: "Three, two, one, liftoff! Your rocket reached the exact target distance!", style: 'celebration' },
  { text: "Station complete! You solved every real-world Grade 5 challenge!", style: 'celebration' },
  // PRACTICE
  { text: "Excellent! You've got it!", style: 'encouragement', existing: 'assets/audio/audio_excellent_youve_got_it_17.mp3' },
  { text: "Brilliant! Keep going!", style: 'encouragement', existing: 'assets/audio/audio_brilliant_keep_going_18.mp3' },
  { text: "That's exactly right! Well done!", style: 'encouragement', existing: 'assets/audio/audio_thats_exactly_right_well_done_19.mp3' },
  { text: "Not quite, but good try! Remember, turn the story into a math sentence first.", style: 'thinking', existing: 'assets/audio/audio_not_quite_but_good_try_remember_turn_the_story_into_a_m_20.mp3' },
  { text: "Almost! Double-check your percent, rate, or profit calculation and try again.", style: 'thinking', existing: 'assets/audio/audio_almost_doublecheck_your_percent_rate_or_profit_calculat_21.mp3' },
  { text: "Turn the real-life story into a math sentence step by step.", style: 'thinking' },
  { text: "The Boss Battle begins! Answer five questions with three lives to defeat the boss and claim your badge!", style: 'emphasis' },
  { text: "You defeated the boss! Amazing Grade 5 math power!", style: 'celebration' },
  { text: "World complete! Awesome job solving real-life math problems!", style: 'celebration' },
  // REFLECT & CELEBRATION
  { text: "Welcome to the Reflect Phase! Complete the three quick recap questions and share what you learned with Ollie the Owl.", style: 'statement' },
  { text: "Congratulations! You completed the Grade 5 Real-Life Math Quest! You are officially a Real-Life Math Champion!", style: 'celebration' },
];

function filenameFor(text) {
  const hash = crypto.createHash('md5').update(text).digest('hex').slice(0, 8);
  const slug = text.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '_').slice(0, 42);
  return `alice_${slug}_${hash}.mp3`;
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
    body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
  });
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  const entries = [];
  let generated = 0;

  for (let i = 0; i < phrases.length; i++) {
    const { text, style, existing } = phrases[i];
    if (existing && fs.existsSync(path.join(__dirname, '..', 'public', existing))) {
      entries.push([text, existing]);
      continue;
    }

    const filename = filenameFor(text);
    const filePath = path.join(AUDIO_DIR, filename);
    const assetPath = `assets/audio/${filename}`;

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      entries.push([text, assetPath]);
      continue;
    }

    if (!API_KEY) {
      console.warn(`⚠️ No VITE_ELEVENLABS_API_KEY set; skipping generation for: "${text.slice(0, 40)}…"`);
      continue;
    }

    try {
      process.stdout.write(`🎙 Generating Alice [${i + 1}/${phrases.length}] "${text.slice(0, 45)}…" `);
      const buf = await generateAudio(text, style);
      fs.writeFileSync(filePath, buf);
      entries.push([text, assetPath]);
      generated++;
      console.log(`✓ (${buf.length} bytes)`);
      await new Promise((r) => setTimeout(r, 350));
    } catch (err) {
      console.error(`❌ Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js\n// AUTO-GENERATED by scripts/generate_audio.js\nexport const audioMap = {\n${entries
    .map(([t, p]) => `  ${JSON.stringify(t)}: ${JSON.stringify(p)},`)
    .join('\n')}\n};\n`;
  fs.writeFileSync(MAP_PATH, mapContent, 'utf-8');
  console.log(`\n✅ Done. Generated ${generated} new Alice MP3s. audioMap.js has ${entries.length} entries.`);
})();
