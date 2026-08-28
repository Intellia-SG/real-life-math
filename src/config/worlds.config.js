// src/config/worlds.config.js
export const WORLDS = [
  { id: 0, name: 'Grocery Aisle',    emoji: '🛒', accent: '#ff7043',
    description: 'Hunt for the best deals and unit prices in the aisles',
    boss: { name: 'Coupon Boss',    emoji: '🧾', reward: 'Grocery Genius Badge 🛒' } },
  { id: 1, name: 'Sports Arena',     emoji: '🏀', accent: '#4caf50',
    description: 'Work out ticket deals and game-day stats',
    boss: { name: 'Scoreboard Boss', emoji: '🏆', reward: 'Arena Ace Badge 🏀' } },
  { id: 2, name: 'Bake Shop',        emoji: '🧁', accent: '#ec4899',
    description: 'Scale recipes and price up fresh-baked treats',
    boss: { name: 'Frosting Boss',  emoji: '🎂', reward: 'Baker Badge 🧁' } },
  { id: 3, name: 'Road Trip',        emoji: '🚗', accent: '#0ea5e9',
    description: 'Calculate speed, distance, and time on the highway',
    boss: { name: 'Mileage Boss',   emoji: '🗺️', reward: 'Road Trip Badge 🚗' } },
  { id: 4, name: 'Theme Park',       emoji: '🎢', accent: '#ffd54f',
    description: 'Bundle up ride tickets and calculate wait-time rates',
    boss: { name: 'Coaster Boss',   emoji: '🎡', reward: 'Thrill Seeker Badge 🎢' } },
  { id: 5, name: 'Movie Night',      emoji: '🎬', accent: '#ef5350',
    description: 'Work out combo deals and concession-stand savings',
    boss: { name: 'Popcorn Boss',   emoji: '🍿', reward: 'Movie Buff Badge 🎬' } },
  { id: 6, name: 'Pet Store',        emoji: '🐾', accent: '#8d6e63',
    description: 'Mix pet food ratios and price up adoption bundles',
    boss: { name: 'Fetch Boss',     emoji: '🐶', reward: 'Pet Pro Badge 🐾' } },
  { id: 7, name: 'Music Fest',       emoji: '🎸', accent: '#3f51b5',
    description: 'Price merch bundles and calculate travel time to the stage',
    boss: { name: 'Encore Boss',    emoji: '🎤', reward: 'Festival Badge 🎸' } },
  { id: 8, name: 'Business Bazaar',  emoji: '💰', accent: '#e91e63',
    description: 'Run a market stall — track cost, profit, and loss',
    boss: { name: 'Ledger Boss',    emoji: '📒', reward: 'Entrepreneur Badge 💰' } },
  { id: 9, name: 'Space Center',     emoji: '🚀', accent: '#9c27b0',
    description: 'Calculate fuel, speed, and distance for the next launch',
    boss: { name: 'Countdown Boss', emoji: '☄️', reward: 'Mission Control Badge 🚀' } },
];

// ── Practice modes (within each world) ──
export const PRACTICE_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges ──
export const BADGES = [
  { id: 'first_solve',   name: 'First Solve',       icon: '🏅', desc: 'First correct answer' },
  { id: 'hot_streak',    name: 'Hot Streak',        icon: '🔥', desc: '5 consecutive correct' },
  { id: 'mission_star',  name: 'Mission Star',      icon: '🥈', desc: 'Completed all Simulate missions' },
  { id: 'math_master',   name: 'Real-Life Math Master', icon: '🥇', desc: '80%+ correct overall' },
  { id: 'perfect_score', name: 'Perfect Score',     icon: '💎', desc: 'A perfect world score' },
  { id: 'boss_slayer',   name: 'Boss Slayer',       icon: '👑', desc: 'Defeated a boss battle' },
  { id: 'full_journey',  name: 'Full Journey',      icon: '🌟', desc: 'Completed every phase' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
