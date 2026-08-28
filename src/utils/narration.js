// src/utils/narration.js
//
// Semantic helper functions wrap narration text with an ElevenLabs
// "style" tag. Every string here MUST exactly match the on-screen
// text shown in UI components (1:1 parity) and the `phrases` array
// in scripts/generate_audio.js, so audioMap.js lookups succeed.
//
// Units and symbols are always spelled out in full in narrated text —
// "dollars" never "$", "percent" never "%", "kilometers per hour" never
// "km/h" — so text-to-speech reads them naturally instead of stumbling
// over symbols/abbreviations. This also applies to any other shorthand
// that might appear on screen (e.g. "g" is always narrated as "grams",
// never read as the letter G).

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's go on a mission to solve real-life math, from the shop to outer space!")];
}

// wonder.constants.js and other on-screen text keep compact, standard
// math notation ("$60", "25% off", "5 km/h") since it reads naturally on
// screen. This helper spells every symbol and unit out in full —
// "60 dollars", "25 percent off", "5 kilometers per hour" — right before
// the text reaches text-to-speech. Order matters: compound units
// (km/h) must be replaced before their shorter substrings (km) or the
// replacement would double up.
function spellUnits(text) {
  return text
    .replace(/\$(\d+(?:\.\d+)?)/g, '$1 dollars')
    .replace(/(\d+(?:\.\d+)?)\s*km\/h/g, '$1 kilometers per hour')
    .replace(/(\d+(?:\.\d+)?)\s*%/g, '$1 percent')
    .replace(/(\d+(?:\.\d+)?)\s*km\b/g, '$1 kilometers')
    .replace(/(\d+(?:\.\d+)?)\s*kg\b/g, '$1 kilograms')
    .replace(/(\d+(?:\.\d+)?)\s*cm\b/g, '$1 centimeters')
    .replace(/(\d+(?:\.\d+)?)\s*ml\b/g, '$1 milliliters')
    .replace(/(\d+(?:\.\d+)?)\s*g\b/g, '$1 grams')
    .replace(/(\d+(?:\.\d+)?)\s*l\b/g, '$1 liters')
    .replace(/(\d+(?:\.\d+)?)\s*h\b/g, '$1 hours');
}

// ─── WONDER ──────────────────────────────────────────────────────────────
// Narrates the EXACT question + subtext shown on screen (built from the
// WONDER_QUESTIONS entry itself) so audio/visual text can never drift apart.
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${spellUnits(wonder.question)}`),
    think(spellUnits(wonder.subtext)),
  ];
}

// ─── STORY — "Maya & Theo's Real-Life Math Challenge" ─────────────────────
export const storyNarrations = {
  realLifeMath: [
    say("Maya and Theo just signed up for the school fair's Real-Life Math Challenge — three booths that test whether classroom math actually works out in the real world. First stop: the Shopping booth, where a 60 dollar jacket is on sale for 25 percent off. Before they can move on, they have to figure out the real price."),
    say("Ollie the owl swooped in with a secret: the exact same formulas from class are the tools people use every single day. A percentage tells you exactly how much you save on a sale. A rate tells you how fast something is moving. And profit versus loss tells a business owner whether they're actually making money. Twenty-five percent of sixty dollars is fifteen dollars, so that jacket really costs forty-five dollars."),
    say("Math shows up in more places than you'd think, said Ollie. At a shop, percentages find your discount. Running a stall, profit and loss show if you're earning money. And even launching a rocket depends on rate — distance divided by time. Whichever quest you're on, the trick is always the same: turn the real-world story into a math sentence, then solve it."),
    celebrate("With the jacket's real price figured out, Maya and Theo raced off toward the market stall and the launch pad, ready to prove that real-life math is everywhere once you know how to look for it. Your turn now!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Mission one — Shopping! Scan discount coupons, compare savings versus sale price, and complete the checkout!")],
  [say("Mission two — Business! Serve customers at your market stall, ring up sales, and track revenue versus cost to find your profit or loss!")],
  [say("Final mission — Space! Set your rocket's speed and flight hours, calculate distance, and ignite the engines!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PRACTICE ───────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember, turn the story into a math sentence first."),
  think("Almost! Double-check your percent, rate, or profit calculation and try again."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Real-Life Math Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Real-Life Math Trophy is yours!")];
}
