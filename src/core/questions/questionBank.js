// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Real-Life Math Applications — Percentages, Rates, Ratios &
// Profit/Loss (Grade 6)
import { BADGES, WORLDS } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// ── Per-world flavour: every world's practice questions are dressed in
// that world's own everyday objects, so Grocery Aisle is always about
// grocery items, Space Center is always about rockets, and so on. ────────
const WORLD_CONTEXTS = [
  { item: 'bag of trail mix', itemPlural: 'bags of trail mix', vehicle: 'shopping cart',
    unitNoun: 'apple', ratioAName: 'cups of nuts', ratioBName: 'cups of raisins', ratioAShort: 'Nuts', ratioBShort: 'Raisins',
    statActivity: 'grocery trips', statSingular: 'Trip', statNoun: 'total spent (in dollars)', emoji: '🛒' }, // 0 Grocery Aisle
  { item: 'game ticket', itemPlural: 'game tickets', vehicle: 'team bus',
    unitNoun: 'ticket', ratioAName: 'wins', ratioBName: 'losses', ratioAShort: 'Wins', ratioBShort: 'Losses',
    statActivity: 'games', statSingular: 'Game', statNoun: 'points scored', emoji: '🏀' }, // 1 Sports Arena
  { item: 'cupcake box', itemPlural: 'cupcake boxes', vehicle: 'delivery bike',
    unitNoun: 'cupcake', ratioAName: 'cups of flour', ratioBName: 'cups of sugar', ratioAShort: 'Flour', ratioBShort: 'Sugar',
    statActivity: 'baking batches', statSingular: 'Batch', statNoun: 'cupcakes baked', emoji: '🧁' }, // 2 Bake Shop
  { item: 'souvenir', itemPlural: 'souvenirs', vehicle: 'family car',
    unitNoun: 'souvenir', ratioAName: 'liters of gas', ratioBName: 'hours driven', ratioAShort: 'Gas', ratioBShort: 'Hours',
    statActivity: 'road-trip days', statSingular: 'Day', statNoun: 'kilometers driven', emoji: '🚗' }, // 3 Road Trip
  { item: 'ride wristband', itemPlural: 'ride wristbands', vehicle: 'roller coaster',
    unitNoun: 'ride token', ratioAName: 'red tickets', ratioBName: 'blue tickets', ratioAShort: 'Red', ratioBShort: 'Blue',
    statActivity: 'park visits', statSingular: 'Visit', statNoun: 'rides ridden', emoji: '🎢' }, // 4 Theme Park
  { item: 'movie ticket', itemPlural: 'movie tickets', vehicle: 'popcorn cart',
    unitNoun: 'snack pack', ratioAName: 'cups of popcorn', ratioBName: 'tablespoons of butter', ratioAShort: 'Popcorn', ratioBShort: 'Butter',
    statActivity: 'movie nights', statSingular: 'Night', statNoun: 'snacks sold', emoji: '🎬' }, // 5 Movie Night
  { item: 'bag of dog food', itemPlural: 'bags of dog food', vehicle: 'delivery van',
    unitNoun: 'chew toy', ratioAName: 'scoops of kibble', ratioBName: 'cups of water', ratioAShort: 'Kibble', ratioBShort: 'Water',
    statActivity: 'adoption days', statSingular: 'Day', statNoun: 'pets adopted', emoji: '🐾' }, // 6 Pet Store
  { item: 'festival T-shirt', itemPlural: 'festival T-shirts', vehicle: 'tour bus',
    unitNoun: 'wristband', ratioAName: 'red beads', ratioBName: 'blue beads', ratioAShort: 'Red', ratioBShort: 'Blue',
    statActivity: 'concert nights', statSingular: 'Night', statNoun: 'wristbands sold', emoji: '🎸' }, // 7 Music Fest
  { item: 'handmade bracelet', itemPlural: 'handmade bracelets', vehicle: 'delivery scooter',
    unitNoun: 'bracelet', ratioAName: 'silver charms', ratioBName: 'gold charms', ratioAShort: 'Silver', ratioBShort: 'Gold',
    statActivity: 'market days', statSingular: 'Day', statNoun: 'bracelets sold', emoji: '💰' }, // 8 Business Bazaar
  { item: 'mission patch', itemPlural: 'mission patches', vehicle: 'rocket',
    unitNoun: 'mission patch', ratioAName: 'liters of fuel', ratioBName: 'liters of oxidizer', ratioAShort: 'Fuel', ratioBShort: 'Oxidizer',
    statActivity: 'test launches', statSingular: 'Launch', statNoun: 'kilometers reached', emoji: '🚀' }, // 9 Space Center
];

const NAMES = ['Maya', 'Theo', 'Priya', 'Dev', 'Aisha', 'Sam', 'Ivy', 'Omar', 'Nora', 'Kai'];

// ═══════════════════════════════════════════════════════════════════
// Numeric / money option helpers
// ═══════════════════════════════════════════════════════════════════
function generateNumericOptions(correct, diff, spread) {
  const step = spread ?? (diff === 1 ? 1 : diff === 2 ? 2 : 3);
  const opts = new Set([correct]);
  const offsets = shuffleArray([step, -step, 2 * step, -2 * step, 3 * step, -3 * step]);
  for (const off of offsets) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0) opts.add(c);
  }
  let guard = 0;
  while (opts.size < 4 && guard < 30) {
    const c = correct + randInt(1, 4) * step * (Math.random() < 0.5 ? 1 : -1);
    if (c > 0) opts.add(c);
    guard++;
  }
  return shuffleArray([...opts]).slice(0, 4);
}

function generateMoneyOptions(correct, diff) {
  const step = diff === 1 ? 2 : diff === 2 ? 3 : 5;
  return generateNumericOptions(correct, diff, step);
}

// Decimal-aware option generator for unit-price (cents) questions
function generateDecimalOptions(correct, diff) {
  const step = diff === 1 ? 0.25 : diff === 2 ? 0.2 : 0.15;
  const opts = new Set([correct]);
  const offsets = shuffleArray([step, -step, 2 * step, -2 * step, 3 * step, -3 * step]);
  for (const off of offsets) {
    if (opts.size >= 4) break;
    const c = +(correct + off).toFixed(2);
    if (c > 0) opts.add(c);
  }
  let guard = 0;
  while (opts.size < 4 && guard < 30) {
    const c = +(correct + randInt(1, 4) * step * (Math.random() < 0.5 ? 1 : -1)).toFixed(2);
    if (c > 0) opts.add(c);
    guard++;
  }
  return shuffleArray([...opts]).slice(0, 4);
}

function rangeForDiff(diff, base) {
  // scales a base [lo, hi] range up with difficulty
  return diff === 1 ? base[0] : diff === 2 ? base[1] : base[2];
}

// Every option is formatted into its final on-screen string right here in
// the bank (e.g. "$45", "62%", "5 km/h") so QuestionCard never needs
// type-specific unit logic — it just renders whatever string it's given.
function fmtMoneyOpts(nums, correct) {
  return { options: nums.map((n) => `$${n}`), correctAnswer: `$${correct}` };
}
function fmtMoney2Opts(nums, correct) {
  return { options: nums.map((n) => `$${n.toFixed(2)}`), correctAnswer: `$${correct.toFixed(2)}` };
}
function fmtUnitOpts(nums, correct, unit) {
  return { options: nums.map((n) => `${n} ${unit}`), correctAnswer: `${correct} ${unit}` };
}
function fmtPlainOpts(nums, correct) {
  return { options: nums.map((n) => `${n}`), correctAnswer: `${correct}` };
}

// ═══════════════════════════════════════════════════════════════════
// Q1: Percentage discount — find the sale price or the discount amount
// ═══════════════════════════════════════════════════════════════════
function genQ1(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const priceOptions = rangeForDiff(diff, [
    [20, 40, 50, 60, 80],
    [45, 65, 75, 90, 120],
    [85, 95, 135, 155, 220],
  ]);
  const PERCENTS = rangeForDiff(diff, [[10, 20, 25], [10, 20, 25, 50], [15, 20, 30, 40, 75]]);

  let original, percent, discountAmt;
  let guard = 0;
  do {
    original = pick(priceOptions);
    percent = pick(PERCENTS);
    discountAmt = (original * percent) / 100;
    guard++;
  } while (!Number.isInteger(discountAmt) && guard < 40);
  const salePrice = original - discountAmt;
  const missingSlot = Math.random() < 0.5 ? 'sale' : 'discount';
  const correct = missingSlot === 'sale' ? salePrice : discountAmt;

  const bond = {
    topLabel: missingSlot === 'sale' ? 'Sale Price' : 'Discount Amount',
    topValue: `$${correct}`, topUnit: '',
    legs: [
      { slot: 'original', label: 'Original', value: `$${original}` },
      { slot: 'percent', label: 'Discount %', value: `${percent}%` },
    ],
    missing: 'top',
  };

  return {
    id, type: 'percentage_discount', world: worldId, difficulty: diff,
    original, percent, discountAmt, salePrice, missingSlot,
    questionText: missingSlot === 'sale'
      ? `This ${ctx.item} ${ctx.emoji} costs $${original} and is on sale for ${percent}% off. What is the sale price?`
      : `This ${ctx.item} ${ctx.emoji} costs $${original} and is on sale for ${percent}% off. How much money do you save?`,
    visual: 'value_bond', bond,
    hint1: `First find ${percent}% of $${original}: ${percent}/100 × ${original} = ?`,
    hint2: missingSlot === 'sale' ? `$${original} − $${discountAmt} = ?` : `${percent}% of ${original} = ?`,
    explanation: `${percent}% of $${original} = $${discountAmt}.` + (missingSlot === 'sale'
      ? ` Sale price = $${original} − $${discountAmt} = $${salePrice}.`
      : ` So you save $${discountAmt}.`),
    ...fmtMoneyOpts(generateMoneyOptions(correct, diff), correct),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q2: Percentage tax / tip — find the total, or the price before tax/tip
// ═══════════════════════════════════════════════════════════════════
function genQ2(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const priceOptions = rangeForDiff(diff, [
    [10, 20, 25, 40],
    [30, 45, 60, 75],
    [55, 70, 95, 110, 140],
  ]);
  const PERCENTS = rangeForDiff(diff, [[10, 20], [10, 15, 20, 25], [8, 12, 18, 30]]);
  const kind = Math.random() < 0.5 ? 'sales tax' : 'tip';

  let price, percent, addAmt;
  let guard = 0;
  do {
    price = pick(priceOptions);
    percent = pick(PERCENTS);
    addAmt = (price * percent) / 100;
    guard++;
  } while (!Number.isInteger(addAmt) && guard < 40);
  const total = price + addAmt;

  // Two variants: (a) find total, given price & percent; (b) find price
  // before tax/tip, given the final total & the tax/tip amount.
  const askTotal = Math.random() < 0.6;
  const missingSlot = askTotal ? 'top' : 'price';
  const correct = askTotal ? total : price;

  const bond = askTotal
    ? {
        topLabel: 'Total Cost', topValue: `$${total}`, topUnit: '',
        legs: [
          { slot: 'price', label: 'Price', value: `$${price}` },
          { slot: 'percent', label: kind === 'tip' ? 'Tip %' : 'Tax %', value: `${percent}%` },
        ],
        missing: 'top',
      }
    : {
        topLabel: 'Total Cost', topValue: `$${total}`, topUnit: '',
        legs: [
          { slot: 'price', label: 'Price', value: `$${price}` },
          { slot: 'add', label: kind === 'tip' ? 'Tip' : 'Tax', value: `$${addAmt}` },
        ],
        missing: 'price',
      };

  return {
    id, type: 'percentage_tax_tip', world: worldId, difficulty: diff,
    price, percent, addAmt, total, missingSlot, kind,
    questionText: askTotal
      ? `The bill for this ${ctx.item} ${ctx.emoji} is $${price} before ${kind}. If the ${kind} is ${percent}%, what is the total cost?`
      : `After adding a ${percent}% ${kind} of $${addAmt} for this ${ctx.item} ${ctx.emoji}, the total came to $${total}. What was the price before the ${kind}?`,
    visual: 'value_bond', bond,
    hint1: askTotal
      ? `Find ${percent}% of $${price} first: ${percent}/100 × ${price} = ?`
      : `Price before = Total − ${kind === 'tip' ? 'Tip' : 'Tax'} amount.`,
    hint2: askTotal ? `$${price} + $${addAmt} = ?` : `$${total} − $${addAmt} = ?`,
    explanation: askTotal
      ? `${percent}% of $${price} = $${addAmt}. Total = $${price} + $${addAmt} = $${total}.`
      : `Price before ${kind} = $${total} − $${addAmt} = $${price}.`,
    ...fmtMoneyOpts(generateMoneyOptions(correct, diff), correct),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q3: Unit rate / Better Buy — find a unit price, or pick the cheaper deal
// ═══════════════════════════════════════════════════════════════════
function genQ3(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const UNIT_PRICES = rangeForDiff(diff, [
    [0.50, 0.75, 1.00, 1.25],
    [0.60, 0.90, 1.20, 1.50, 1.80],
    [0.35, 0.65, 1.15, 1.45, 2.05],
  ]);
  const upA = pick(UNIT_PRICES);
  let upB = pick(UNIT_PRICES);
  let guard = 0;
  while (upB === upA && guard < 10) { upB = pick(UNIT_PRICES); guard++; }

  const qtyA = pick([2, 3, 4, 5, 6]);
  const qtyB = pick([2, 3, 4, 5, 6]);
  const priceA = +(upA * qtyA).toFixed(2);
  const priceB = +(upB * qtyB).toFixed(2);
  const cheaperLabel = upA < upB ? 'Option A' : 'Option B';

  const askUnitPrice = Math.random() < 0.4;

  if (askUnitPrice) {
    const correct = upA;
    const betterBuy = {
      labelA: 'Option A', qtyA, priceA: `$${priceA.toFixed(2)}`, unitPriceA: null,
      labelB: 'Option B', qtyB, priceB: `$${priceB.toFixed(2)}`, unitPriceB: `$${upB.toFixed(2)}`,
      missing: 'a', unit: 'each',
    };
    return {
      id, type: 'unit_rate_better_buy', world: worldId, difficulty: diff,
      qtyA, priceA, upA, qtyB, priceB, upB, missingSlot: 'unitA',
      questionText: `Option A: ${qtyA} ${ctx.unitNoun}s ${ctx.emoji} for $${priceA.toFixed(2)}. What is the price per ${ctx.unitNoun}?`,
      visual: 'better_buy', betterBuy,
      hint1: `Unit price = Total price ÷ Quantity.`,
      hint2: `$${priceA.toFixed(2)} ÷ ${qtyA} = ?`,
      explanation: `Unit price = $${priceA.toFixed(2)} ÷ ${qtyA} = $${upA.toFixed(2)} per ${ctx.unitNoun}.`,
      ...fmtMoney2Opts(generateDecimalOptions(correct, diff), correct),
    };
  }

  const betterBuy = {
    labelA: 'Option A', qtyA, priceA: `$${priceA.toFixed(2)}`, unitPriceA: null,
    labelB: 'Option B', qtyB, priceB: `$${priceB.toFixed(2)}`, unitPriceB: null,
    missing: 'both', unit: 'each',
  };
  return {
    id, type: 'unit_rate_better_buy', world: worldId, difficulty: diff,
    qtyA, priceA, upA, qtyB, priceB, upB, missingSlot: 'compare',
    questionText: `Option A: ${qtyA} ${ctx.unitNoun}s ${ctx.emoji} for $${priceA.toFixed(2)}. Option B: ${qtyB} ${ctx.unitNoun}s for $${priceB.toFixed(2)}. Which is the better buy?`,
    visual: 'better_buy', betterBuy,
    hint1: `Find the price per ${ctx.unitNoun} for each option: Total ÷ Quantity.`,
    hint2: `Option A: $${priceA.toFixed(2)} ÷ ${qtyA} = ?  Option B: $${priceB.toFixed(2)} ÷ ${qtyB} = ?`,
    explanation: `Option A costs $${upA.toFixed(2)} per ${ctx.unitNoun}. Option B costs $${upB.toFixed(2)} per ${ctx.unitNoun}. ${cheaperLabel} has the lower unit price, so it's the better buy.`,
    options: ['Option A', 'Option B'],
    correctAnswer: cheaperLabel,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q4: Speed, Distance & Time — find the missing quantity
// ═══════════════════════════════════════════════════════════════════
function genQ4(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const speedOptions = rangeForDiff(diff, [[10, 20, 30, 40], [35, 45, 55, 65], [42, 58, 66, 72, 84]]);
  const timeOptions = rangeForDiff(diff, [[2, 3, 4], [3, 4, 5, 6], [3, 4, 5, 6, 7]]);
  const speed = pick(speedOptions);
  const time = pick(timeOptions);
  const distance = speed * time;

  const missingSlot = pick(['speed', 'time', 'distance']);
  const vals = { speed, time, distance };
  const correct = vals[missingSlot];

  let questionText, hint1, hint2, explanation;
  if (missingSlot === 'distance') {
    questionText = `A ${ctx.vehicle} ${ctx.emoji} travels at ${speed} km/h for ${time} hours. How far does it travel?`;
    hint1 = `Distance = Speed × Time.`;
    hint2 = `${speed} × ${time} = ?`;
    explanation = `Distance = Speed × Time = ${speed} × ${time} = ${distance} kilometers.`;
  } else if (missingSlot === 'speed') {
    questionText = `A ${ctx.vehicle} ${ctx.emoji} travels ${distance} km in ${time} hours. What is its speed?`;
    hint1 = `Speed = Distance ÷ Time.`;
    hint2 = `${distance} ÷ ${time} = ?`;
    explanation = `Speed = Distance ÷ Time = ${distance} ÷ ${time} = ${speed} kilometers per hour.`;
  } else {
    questionText = `A ${ctx.vehicle} ${ctx.emoji} needs to travel ${distance} km at a speed of ${speed} km/h. How many hours will it take?`;
    hint1 = `Time = Distance ÷ Speed.`;
    hint2 = `${distance} ÷ ${speed} = ?`;
    explanation = `Time = Distance ÷ Speed = ${distance} ÷ ${speed} = ${time} hours.`;
  }

  const bond = {
    topLabel: 'Distance', topValue: `${distance} km`, topUnit: '',
    legs: [
      { slot: 'speed', label: 'Speed', value: `${speed} km/h` },
      { slot: 'time', label: 'Time', value: `${time} h` },
    ],
    missing: missingSlot === 'distance' ? 'top' : missingSlot,
  };

  return {
    id, type: 'rate_distance_time', world: worldId, difficulty: diff,
    speed, time, distance, missingSlot,
    questionText, visual: 'value_bond', bond,
    hint1, hint2, explanation,
    ...fmtUnitOpts(
      generateNumericOptions(correct, diff),
      correct,
      missingSlot === 'distance' ? 'km' : missingSlot === 'speed' ? 'km/h' : 'h',
    ),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q5: Ratio scaling — scale a ratio up or down to a new batch size
// ═══════════════════════════════════════════════════════════════════
function genQ5(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const RATIOS = rangeForDiff(diff, [
    [[1, 2], [2, 3], [1, 3], [3, 4]],
    [[2, 5], [3, 5], [4, 5], [2, 7]],
    [[3, 7], [5, 6], [4, 9], [5, 8]],
  ]);
  const [a, b] = pick(RATIOS);
  const scaleFactor = pick(rangeForDiff(diff, [[2, 3], [2, 3, 4], [3, 4, 5]]));
  const scaledA = a * scaleFactor;
  const scaledB = b * scaleFactor;
  const missingSlot = Math.random() < 0.5 ? 'scaledA' : 'scaledB';
  const correct = missingSlot === 'scaledA' ? scaledA : scaledB;

  const questionText = missingSlot === 'scaledA'
    ? `A recipe uses ${a} ${ctx.ratioAName} for every ${b} ${ctx.ratioBName}. For a bigger batch you use ${scaledB} ${ctx.ratioBName}. How many ${ctx.ratioAName} do you need?`
    : `A recipe uses ${a} ${ctx.ratioAName} for every ${b} ${ctx.ratioBName}. For a bigger batch you use ${scaledA} ${ctx.ratioAName}. How many ${ctx.ratioBName} do you need?`;

  const ratioScale = {
    partALabel: ctx.ratioAShort, partBLabel: ctx.ratioBShort,
    origA: a, origB: b, scaledA, scaledB, missing: missingSlot, unit: '',
  };

  return {
    id, type: 'ratio_scale', world: worldId, difficulty: diff,
    a, b, scaleFactor, scaledA, scaledB, missingSlot,
    questionText, visual: 'ratio_scale', ratioScale,
    hint1: `First find the scale factor — how many times bigger is the batch?`,
    hint2: missingSlot === 'scaledA'
      ? `${scaledB} ÷ ${b} = ${scaleFactor}, then ${a} × ${scaleFactor} = ?`
      : `${scaledA} ÷ ${a} = ${scaleFactor}, then ${b} × ${scaleFactor} = ?`,
    explanation: missingSlot === 'scaledA'
      ? `${scaledB} ÷ ${b} = ${scaleFactor}. Then ${a} × ${scaleFactor} = ${scaledA} ${ctx.ratioAName}.`
      : `${scaledA} ÷ ${a} = ${scaleFactor}. Then ${b} × ${scaleFactor} = ${scaledB} ${ctx.ratioBName}.`,
    ...fmtPlainOpts(generateNumericOptions(correct, diff, 1), correct),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q6: Profit & Loss — find the profit/loss amount or the selling price
// ═══════════════════════════════════════════════════════════════════
function genQ6(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const costOptions = rangeForDiff(diff, [[5, 8, 10, 12], [15, 18, 20, 25, 30], [25, 32, 40, 48, 55]]);
  const changeOptions = rangeForDiff(diff, [[2, 3, 4], [4, 6, 8, 10], [6, 9, 12, 15]]);
  const cost = pick(costOptions);
  const isProfit = Math.random() < 0.7;
  const change = pick(changeOptions);
  const sellingPrice = isProfit ? cost + change : Math.max(1, cost - change);
  const resultLabel = isProfit ? 'Profit' : 'Loss';
  const resultValue = Math.abs(sellingPrice - cost);

  const missingSlot = Math.random() < 0.6 ? 'result' : 'selling';
  let correct, questionText, hint1, hint2, explanation, legs, topLabel, topValue;

  if (missingSlot === 'result') {
    correct = resultValue;
    questionText = `A stall buys this ${ctx.item} ${ctx.emoji} for $${cost} (cost price) and sells it for $${sellingPrice} (selling price). What is the ${resultLabel.toLowerCase()}?`;
    hint1 = isProfit ? `Profit = Selling Price − Cost Price.` : `Loss = Cost Price − Selling Price.`;
    hint2 = isProfit ? `$${sellingPrice} − $${cost} = ?` : `$${cost} − $${sellingPrice} = ?`;
    explanation = isProfit
      ? `Selling Price − Cost Price = $${sellingPrice} − $${cost} = $${resultValue} profit.`
      : `Cost Price − Selling Price = $${cost} − $${sellingPrice} = $${resultValue} loss.`;
    topLabel = resultLabel; topValue = `$${resultValue}`;
    legs = [
      { slot: 'cost', label: 'Cost', value: `$${cost}` },
      { slot: 'selling', label: 'Selling', value: `$${sellingPrice}` },
    ];
  } else {
    correct = sellingPrice;
    questionText = `A stall buys this ${ctx.item} ${ctx.emoji} for $${cost} (cost price) and makes a ${resultLabel.toLowerCase()} of $${resultValue}. What is the selling price?`;
    hint1 = isProfit ? `Selling Price = Cost Price + Profit.` : `Selling Price = Cost Price − Loss.`;
    hint2 = isProfit ? `$${cost} + $${resultValue} = ?` : `$${cost} − $${resultValue} = ?`;
    explanation = isProfit
      ? `Cost Price + Profit = $${cost} + $${resultValue} = $${sellingPrice}.`
      : `Cost Price − Loss = $${cost} − $${resultValue} = $${sellingPrice}.`;
    topLabel = 'Selling Price'; topValue = `$${sellingPrice}`;
    legs = [
      { slot: 'cost', label: 'Cost', value: `$${cost}` },
      { slot: 'result', label: resultLabel, value: `$${resultValue}` },
    ];
  }

  const bond = { topLabel, topValue, topUnit: '', legs, missing: 'top' };

  return {
    id, type: 'profit_loss', world: worldId, difficulty: diff,
    cost, sellingPrice, resultValue, isProfit, missingSlot,
    questionText, visual: 'value_bond', bond,
    hint1, hint2, explanation,
    ...fmtMoneyOpts(generateMoneyOptions(correct, diff), correct),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q7: True / False — real-life math concept statements
// ═══════════════════════════════════════════════════════════════════
const CONCEPT_STATEMENTS = [
  { text: 'To find a sale price after a percent discount, you subtract the discount amount from the original price.', answer: 'True',
    explanation: 'Sale Price = Original Price − Discount Amount, so subtracting is exactly right.' },
  { text: 'If a $50 item is 50% off, the sale price is $50.', answer: 'False',
    explanation: '50% of $50 is $25, so the sale price is $50 − $25 = $25, not $50.' },
  { text: 'Profit is found by adding the cost price and the selling price together.', answer: 'False',
    explanation: 'Profit = Selling Price − Cost Price. Adding them together does not give the profit.' },
  { text: 'Speed can be found by dividing distance by time.', answer: 'True',
    explanation: 'Speed = Distance ÷ Time, one of the three rate formulas that all connect to each other.' },
  { text: 'If a vehicle travels faster, it takes less time to cover the same distance.', answer: 'True',
    explanation: 'Since Time = Distance ÷ Speed, a bigger speed for the same distance always gives a smaller time.' },
  { text: 'Two options with the same total price always have the same price per unit.', answer: 'False',
    explanation: 'Unit price also depends on the quantity — buying more items for the same total price means a lower unit price.' },
  { text: 'A ratio can be scaled up by multiplying both parts by the same number.', answer: 'True',
    explanation: 'Multiplying both parts of a ratio by the same number keeps the ratio equivalent — this is how recipes are scaled.' },
  { text: 'Adding a sales tax to a price always makes the total cost less than the original price.', answer: 'False',
    explanation: 'Sales tax is added on top of the price, so the total is always more than the original price, not less.' },
  { text: 'A business makes a loss when the selling price is less than the cost price.', answer: 'True',
    explanation: 'Loss happens exactly when Selling Price < Cost Price — the business gets back less than it spent.' },
];

function genQ7(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const useNumeric = Math.random() < 0.5;

  if (useNumeric) {
    const priceOptions = rangeForDiff(diff, [[20, 40, 60], [50, 70, 90, 110], [65, 85, 120, 150]]);
    const PERCENTS = [10, 20, 25, 50];
    let original, percent, discountAmt;
    let guard = 0;
    do {
      original = pick(priceOptions);
      percent = pick(PERCENTS);
      discountAmt = (original * percent) / 100;
      guard++;
    } while (!Number.isInteger(discountAmt) && guard < 40);
    const realSale = original - discountAmt;
    const isTrue = Math.random() < 0.5;
    const shownSale = isTrue ? realSale : realSale + pick([5, -5, 10, -10]);
    return {
      id, type: 'true_false_reallife', world: worldId, difficulty: diff,
      missingSlot: 'none',
      questionText: `This ${ctx.item} ${ctx.emoji} costs $${original} and is ${percent}% off. Someone says the sale price is $${shownSale}. True or False?`,
      visual: 'sentence',
      hint1: `Find ${percent}% of $${original} first, then subtract it from $${original}.`,
      hint2: `${percent}% of ${original} = ${discountAmt}, so the sale price = ${original} − ${discountAmt} = ?`,
      explanation: `${percent}% of $${original} = $${discountAmt}, so the real sale price is $${realSale}. The statement is ${isTrue ? 'True ✓' : 'False ✗'}.`,
      options: ['True', 'False'],
      correctAnswer: isTrue ? 'True' : 'False',
    };
  }

  const s = pick(CONCEPT_STATEMENTS);
  return {
    id, type: 'true_false_reallife', world: worldId, difficulty: diff,
    missingSlot: 'none',
    questionText: `In ${WORLDS[worldId].name} ${ctx.emoji}, Ollie the owl says: "${s.text}" True or False?`,
    visual: 'sentence',
    hint1: `Think about how percentages, rates, and profit or loss actually work.`,
    hint2: `Try picturing or working through a quick example to test the statement.`,
    explanation: s.explanation,
    options: ['True', 'False'],
    correctAnswer: s.answer,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q8: Word problem — a real-life scenario with a missing value
// ═══════════════════════════════════════════════════════════════════
function genQ8(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const name = pick(NAMES);
  const useShopping = Math.random() < 0.5;

  if (useShopping) {
    const priceOptions = rangeForDiff(diff, [[20, 30, 40], [35, 45, 55, 65], [48, 62, 78, 95]]);
    const PERCENTS = [10, 20, 25, 50];
    let original, percent, discountAmt;
    let guard = 0;
    do {
      original = pick(priceOptions);
      percent = pick(PERCENTS);
      discountAmt = (original * percent) / 100;
      guard++;
    } while (!Number.isInteger(discountAmt) && guard < 40);
    const salePrice = original - discountAmt;
    const paidCandidates = [salePrice + 5, salePrice + 10, salePrice + 20].filter((p) => p > salePrice);
    const paid = paidCandidates.length ? pick(paidCandidates) : salePrice + 10;
    const change = paid - salePrice;
    return {
      id, type: 'word_problem_reallife', world: worldId, difficulty: diff,
      missingSlot: 'change',
      questionText: `${name} buys this ${ctx.item} ${ctx.emoji} for $${original}, discounted by ${percent}%. ${name} pays with a $${paid} bill. How much change should ${name} get back?`,
      visual: 'sentence',
      hint1: `First find the sale price: ${percent}% of $${original} is the discount.`,
      hint2: `Sale price = $${original} − $${discountAmt} = $${salePrice}. Change = $${paid} − $${salePrice} = ?`,
      explanation: `Discount = ${percent}% of $${original} = $${discountAmt}. Sale price = $${salePrice}. Change = $${paid} − $${salePrice} = $${change}.`,
      ...fmtMoneyOpts(generateMoneyOptions(change, diff), change),
    };
  }

  const speedOptions = rangeForDiff(diff, [[3, 4, 5], [4, 5, 6, 7], [5, 6, 7, 8]]);
  const speed = pick(speedOptions);
  const time1 = pick([1, 2]);
  const dist1 = speed * time1;
  const multiplier = pick([2, 3]);
  const dist2 = dist1 * multiplier;
  const time2 = time1 * multiplier;
  return {
    id, type: 'word_problem_reallife', world: worldId, difficulty: diff,
    missingSlot: 'time2',
    questionText: `${name} travels by ${ctx.vehicle} ${ctx.emoji} and covers ${dist1} km in ${time1} hour(s). At the same speed, how many hours will a ${dist2} km trip take?`,
    visual: 'sentence',
    hint1: `First find the speed: Speed = Distance ÷ Time.`,
    hint2: `Speed = ${dist1} ÷ ${time1} = ${speed} km/h. Time = ${dist2} ÷ ${speed} = ?`,
    explanation: `Speed = ${dist1} ÷ ${time1} = ${speed} kilometers per hour. Time for ${dist2} km = ${dist2} ÷ ${speed} = ${time2} hours.`,
    ...fmtUnitOpts(generateNumericOptions(time2, diff, 1), time2, 'h'),
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q9: Identify the operation — Percentage, Rate, Ratio, or Profit & Loss?
// ═══════════════════════════════════════════════════════════════════
const SCENARIO_BANK = [
  { text: 'finding how much you save when a price is marked down by a percent', answer: 'Percentage Discount' },
  { text: 'finding the total bill after adding a percent tax or tip', answer: 'Percentage Increase' },
  { text: 'figuring out how fast something is moving, given distance and time', answer: 'Rate (Speed)' },
  { text: 'scaling a recipe up or down while keeping the same taste', answer: 'Ratio' },
  { text: 'finding out whether a sale made money or lost money', answer: 'Profit & Loss' },
  { text: 'comparing two package sizes to see which costs less per item', answer: 'Unit Rate' },
];

function genQ9(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const s = pick(SCENARIO_BANK);
  const allAnswers = [...new Set(SCENARIO_BANK.map((x) => x.answer))];
  const distractors = shuffleArray(allAnswers.filter((a) => a !== s.answer)).slice(0, 3);
  const options = shuffleArray([s.answer, ...distractors]);

  return {
    id, type: 'identify_operation', world: worldId, difficulty: diff,
    missingSlot: 'none',
    questionText: `You're working at this ${ctx.item} ${ctx.emoji} stand and need to know: ${s.text}. Which math tool do you need?`,
    visual: 'sentence',
    hint1: `Think about whether this is a percent change, a rate, a ratio, or money made/lost.`,
    hint2: `Is it about comparing per-item cost, converting a percent, or speed?`,
    explanation: `This describes ${s.answer} — it's about ${s.text}.`,
    options,
    correctAnswer: s.answer,
  };
}

// ═══════════════════════════════════════════════════════════════════
// Q10: Data & Statistics — Average (Mean) in a real-life context
// ═══════════════════════════════════════════════════════════════════
function genQ10(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const base = rangeForDiff(diff, [[4, 5, 6, 7, 8], [8, 10, 12, 14, 16], [15, 18, 21, 24, 27]]);

  let v1, v2, v3, mean;
  let guard = 0;
  do {
    v1 = pick(base); v2 = pick(base); v3 = pick(base);
    mean = (v1 + v2 + v3) / 3;
    guard++;
  } while (!Number.isInteger(mean) && guard < 60);

  const slots = ['v1', 'v2', 'v3'];
  const missingSlot = Math.random() < 0.5 ? 'mean' : pick(slots);
  const vals = { v1, v2, v3 };
  let correct, questionText, hint1, hint2, explanation;

  if (missingSlot === 'mean') {
    correct = mean;
    questionText = `Over 3 ${ctx.statActivity} ${ctx.emoji}, the ${ctx.statNoun} were ${v1}, ${v2}, and ${v3}. What is the average (mean)?`;
    hint1 = `Mean = sum of all values ÷ number of values.`;
    hint2 = `(${v1} + ${v2} + ${v3}) ÷ 3 = ?`;
    explanation = `(${v1} + ${v2} + ${v3}) ÷ 3 = ${v1 + v2 + v3} ÷ 3 = ${mean}.`;
  } else {
    correct = vals[missingSlot];
    const knownVals = slots.filter((s) => s !== missingSlot).map((s) => vals[s]);
    questionText = `Over 3 ${ctx.statActivity} ${ctx.emoji}, the average ${ctx.statNoun} was ${mean}. Two of the three values were ${knownVals[0]} and ${knownVals[1]}. What was the third value?`;
    hint1 = `Total = Mean × number of values.`;
    hint2 = `${mean} × 3 = ${mean * 3}, then subtract the two known values.`;
    explanation = `Total = ${mean} × 3 = ${mean * 3}. Third value = ${mean * 3} − ${knownVals[0]} − ${knownVals[1]} = ${correct}.`;
  }

  const average = {
    values: [
      { slot: 'v1', label: `${ctx.statSingular} 1`, value: v1 },
      { slot: 'v2', label: `${ctx.statSingular} 2`, value: v2 },
      { slot: 'v3', label: `${ctx.statSingular} 3`, value: v3 },
    ],
    meanLabel: 'Mean', meanValue: mean, missing: missingSlot, unit: '',
  };

  return {
    id, type: 'average_reallife', world: worldId, difficulty: diff,
    v1, v2, v3, mean, missingSlot,
    questionText, visual: 'average', average,
    hint1, hint2, explanation,
    ...fmtPlainOpts(generateNumericOptions(correct, diff, 1), correct),
  };
}

const TYPES = [
  ['percentage_discount',    genQ1],
  ['percentage_tax_tip',     genQ2],
  ['unit_rate_better_buy',   genQ3],
  ['rate_distance_time',     genQ4],
  ['ratio_scale',            genQ5],
  ['profit_loss',            genQ6],
  ['true_false_reallife',    genQ7],
  ['word_problem_reallife',  genQ8],
  ['identify_operation',     genQ9],
  ['average_reallife',       genQ10],
];

// Every world gets exactly one of each of the 10 question types, so a
// world's practice pool is always fully themed to that world's title
// (Grocery Aisle → groceries, Space Center → rockets, etc.) — 10 worlds
// × 10 types = 100 questions total.
export function generateSessionQuestions() {
  const all = [];
  let counter = 1;
  for (let w = 0; w < 10; w++) {
    for (let t = 0; t < TYPES.length; t++) {
      const [, genFn] = TYPES[t];
      const diff = ((w + t) % 3) + 1;
      const type = TYPES[t][0];
      all.push(genFn(`${type}_${counter++}`, w, diff));
    }
  }
  return shuffleArray(all);
}

export const BADGE_TESTS = {
  first_solve:    (s) => s.totalScore > 0,
  hot_streak:     (s) => s.maxStreak >= 5,
  mission_star:   (s) => s.simulateDone,
  math_master:    (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_score:  (s) => s.worldResults.some((w) => w && w.correct === w.total),
  boss_slayer:    (s) => s.bossWon,
  full_journey:   (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter((b) => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
