// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Real-Life Math Applications — Percentages, Unit Rates, Ratios,
// Speed/Distance/Time & Profit/Loss (Grade 5)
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

const WORLD_CONTEXTS = [
  { item: 'bag of trail mix', itemPlural: 'bags of trail mix', vehicle: 'delivery cart',
    unitNoun: 'apple', ratioAName: 'cups of nuts', ratioBName: 'cups of raisins', ratioAShort: 'Nuts', ratioBShort: 'Raisins',
    statActivity: 'grocery trips', statSingular: 'Trip', statNoun: 'total spent (in dollars)', emoji: '🛒' },
  { item: 'game ticket', itemPlural: 'game tickets', vehicle: 'team bus',
    unitNoun: 'ticket', ratioAName: 'wins', ratioBName: 'losses', ratioAShort: 'Wins', ratioBShort: 'Losses',
    statActivity: 'games', statSingular: 'Game', statNoun: 'points scored', emoji: '🏀' },
  { item: 'cupcake box', itemPlural: 'cupcake boxes', vehicle: 'delivery bike',
    unitNoun: 'cupcake', ratioAName: 'cups of flour', ratioBName: 'cups of sugar', ratioAShort: 'Flour', ratioBShort: 'Sugar',
    statActivity: 'baking batches', statSingular: 'Batch', statNoun: 'cupcakes baked', emoji: '🧁' },
  { item: 'souvenir', itemPlural: 'souvenirs', vehicle: 'family car',
    unitNoun: 'souvenir', ratioAName: 'liters of gas', ratioBName: 'hours driven', ratioAShort: 'Gas', ratioBShort: 'Hours',
    statActivity: 'road-trip days', statSingular: 'Day', statNoun: 'kilometers driven', emoji: '🚗' },
  { item: 'ride wristband', itemPlural: 'ride wristbands', vehicle: 'park tram',
    unitNoun: 'ride token', ratioAName: 'red tickets', ratioBName: 'blue tickets', ratioAShort: 'Red', ratioBShort: 'Blue',
    statActivity: 'park visits', statSingular: 'Visit', statNoun: 'rides ridden', emoji: '🎢' },
  { item: 'movie ticket', itemPlural: 'movie tickets', vehicle: 'popcorn cart',
    unitNoun: 'snack pack', ratioAName: 'cups of popcorn', ratioBName: 'spoons of butter', ratioAShort: 'Popcorn', ratioBShort: 'Butter',
    statActivity: 'movie nights', statSingular: 'Night', statNoun: 'snacks sold', emoji: '🎬' },
  { item: 'bag of dog food', itemPlural: 'bags of dog food', vehicle: 'pet van',
    unitNoun: 'chew toy', ratioAName: 'scoops of kibble', ratioBName: 'cups of water', ratioAShort: 'Kibble', ratioBShort: 'Water',
    statActivity: 'adoption days', statSingular: 'Day', statNoun: 'pets adopted', emoji: '🐾' },
  { item: 'festival T-shirt', itemPlural: 'festival T-shirts', vehicle: 'tour bus',
    unitNoun: 'wristband', ratioAName: 'red beads', ratioBName: 'blue beads', ratioAShort: 'Red', ratioBShort: 'Blue',
    statActivity: 'concert nights', statSingular: 'Night', statNoun: 'wristbands sold', emoji: '🎸' },
  { item: 'handmade bracelet', itemPlural: 'handmade bracelets', vehicle: 'scooter',
    unitNoun: 'bracelet', ratioAName: 'silver charms', ratioBName: 'gold charms', ratioAShort: 'Silver', ratioBShort: 'Gold',
    statActivity: 'market days', statSingular: 'Day', statNoun: 'bracelets sold', emoji: '💰' },
  { item: 'mission patch', itemPlural: 'mission patches', vehicle: 'rocket',
    unitNoun: 'mission patch', ratioAName: 'liters of fuel', ratioBName: 'liters of air', ratioAShort: 'Fuel', ratioBShort: 'Air',
    statActivity: 'test launches', statSingular: 'Launch', statNoun: 'kilometers reached', emoji: '🚀' },
];

const NAMES = ['Maya', 'Theo', 'Priya', 'Dev', 'Aisha', 'Sam', 'Ivy', 'Omar', 'Nora', 'Kai'];

function generateNumericOptions(correct, diff, spread) {
  const step = spread ?? (diff === 1 ? 1 : diff === 2 ? 2 : 4);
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
  const step = diff === 1 ? 2 : diff === 2 ? 4 : 5;
  return generateNumericOptions(correct, diff, step);
}

function generateDecimalOptions(correct, diff) {
  const step = diff === 1 ? 0.5 : 0.25;
  const opts = new Set([correct]);
  const offsets = shuffleArray([step, -step, 2 * step, -2 * step, 3 * step, -3 * step]);
  for (const off of offsets) {
    if (opts.size >= 4) break;
    const c = +(correct + off).toFixed(2);
    if (c > 0) opts.add(c);
  }
  let guard = 0;
  while (opts.size < 4 && guard < 30) {
    const c = +(correct + randInt(1, 4) * step).toFixed(2);
    if (c > 0) opts.add(c);
    guard++;
  }
  return shuffleArray([...opts]).slice(0, 4);
}

function rangeForDiff(diff, base) {
  return diff === 1 ? base[0] : diff === 2 ? base[1] : base[2];
}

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

// Q1: Grade 5 Percentage discount (benchmark percents with clean whole-dollar results)
function genQ1(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const PAIRS = rangeForDiff(diff, [
    [[20, 50], [40, 25], [60, 25], [80, 10], [40, 50]],
    [[60, 20], [80, 25], [100, 20], [50, 10], [120, 25]],
    [[80, 75], [120, 50], [200, 25], [100, 30], [160, 25]],
  ]);

  const [original, percent] = pick(PAIRS);
  const discountAmt = (original * percent) / 100;
  const salePrice = original - discountAmt;
  const missingSlot = Math.random() < 0.5 ? 'sale' : 'discount';
  const correct = missingSlot === 'sale' ? salePrice : discountAmt;

  const bond = {
    topLabel: missingSlot === 'sale' ? 'Sale Price' : 'Money Saved',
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
    hint1: `First find ${percent}% of $${original}. (Tip: 10% = ÷10, 25% = ÷4, 50% = ÷2)`,
    hint2: missingSlot === 'sale' ? `$${original} − $${discountAmt} = ?` : `${percent}% of $${original} = ?`,
    explanation: `${percent}% of $${original} = $${discountAmt}.` + (missingSlot === 'sale'
      ? ` Sale price = $${original} − $${discountAmt} = $${salePrice}.`
      : ` So you save $${discountAmt}.`),
    ...fmtMoneyOpts(generateMoneyOptions(correct, diff), correct),
  };
}

// Q2: Grade 5 Percentage tip / fair fee (benchmark percents)
function genQ2(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const PAIRS = rangeForDiff(diff, [
    [[20, 10], [30, 10], [40, 25], [20, 50]],
    [[40, 10], [60, 10], [80, 25], [50, 20]],
    [[100, 10], [100, 25], [120, 25], [80, 20]],
  ]);
  const kind = Math.random() < 0.5 ? 'tip' : 'fair fee';
  const [price, percent] = pick(PAIRS);
  const addAmt = (price * percent) / 100;
  const total = price + addAmt;

  const askTotal = Math.random() < 0.65;
  const missingSlot = askTotal ? 'top' : 'price';
  const correct = askTotal ? total : price;

  const bond = askTotal
    ? {
        topLabel: 'Total Cost', topValue: `$${total}`, topUnit: '',
        legs: [
          { slot: 'price', label: 'Price', value: `$${price}` },
          { slot: 'percent', label: kind === 'tip' ? 'Tip %' : 'Fee %', value: `${percent}%` },
        ],
        missing: 'top',
      }
    : {
        topLabel: 'Total Cost', topValue: `$${total}`, topUnit: '',
        legs: [
          { slot: 'price', label: 'Price', value: `$${price}` },
          { slot: 'add', label: kind === 'tip' ? 'Tip' : 'Fee', value: `$${addAmt}` },
        ],
        missing: 'price',
      };

  return {
    id, type: 'percentage_tax_tip', world: worldId, difficulty: diff,
    price, percent, addAmt, total, missingSlot, kind,
    questionText: askTotal
      ? `The bill for this ${ctx.item} ${ctx.emoji} is $${price}. If you add a ${percent}% ${kind}, what is the total cost?`
      : `After adding a ${percent}% ${kind} of $${addAmt} for this ${ctx.item} ${ctx.emoji}, the total came to $${total}. What was the price before the ${kind}?`,
    visual: 'value_bond', bond,
    hint1: askTotal
      ? `Find ${percent}% of $${price} first, then add it to $${price}.`
      : `Price before = Total − ${kind === 'tip' ? 'Tip' : 'Fee'} amount.`,
    hint2: askTotal ? `$${price} + $${addAmt} = ?` : `$${total} − $${addAmt} = ?`,
    explanation: askTotal
      ? `${percent}% of $${price} = $${addAmt}. Total = $${price} + $${addAmt} = $${total}.`
      : `Price before ${kind} = $${total} − $${addAmt} = $${price}.`,
    ...fmtMoneyOpts(generateMoneyOptions(correct, diff), correct),
  };
}

// Q3: Grade 5 Unit rate / Better Buy
function genQ3(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const UNIT_PRICES = rangeForDiff(diff, [
    [0.50, 1.00, 1.50, 2.00],
    [1.00, 1.50, 2.00, 2.50, 3.00],
    [1.25, 1.50, 2.00, 2.50, 3.50],
  ]);
  const upA = pick(UNIT_PRICES);
  const remaining = UNIT_PRICES.filter((u) => u !== upA);
  const upB = pick(remaining);

  const qtyA = pick([2, 3, 4, 5]);
  const qtyB = pick([2, 3, 4, 5]);
  const priceA = +(upA * qtyA).toFixed(2);
  const priceB = +(upB * qtyB).toFixed(2);
  const cheaperLabel = upA < upB ? 'Option A' : 'Option B';

  const askUnitPrice = Math.random() < 0.45;

  if (askUnitPrice) {
    const correct = upA;
    const betterBuy = {
      labelA: 'Option A', qtyA, priceA: `$${priceA.toFixed(2)}`, unitPriceA: null,
      labelB: 'Option B', qtyB, priceB: `$${priceB.toFixed(2)}`, unitPriceB: `$${upB.toFixed(2)}`,
      missing: 'a',
    };
    return {
      id, type: 'unit_rate_better_buy', world: worldId, difficulty: diff,
      qtyA, priceA, upA, qtyB, priceB, upB, missingSlot: 'unitA',
      questionText: `Option A: ${qtyA} ${ctx.unitNoun}s ${ctx.emoji} for $${priceA.toFixed(2)}. What is the price for 1 ${ctx.unitNoun}?`,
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
    missing: 'both',
  };
  return {
    id, type: 'unit_rate_better_buy', world: worldId, difficulty: diff,
    qtyA, priceA, upA, qtyB, priceB, upB, missingSlot: 'compare',
    questionText: `Option A: ${qtyA} ${ctx.unitNoun}s ${ctx.emoji} for $${priceA.toFixed(2)}. Option B: ${qtyB} ${ctx.unitNoun}s for $${priceB.toFixed(2)}. Which is the better buy?`,
    visual: 'better_buy', betterBuy,
    hint1: `Divide Total Price ÷ Quantity for each option.`,
    hint2: `Option A: $${priceA.toFixed(2)} ÷ ${qtyA} = ?  Option B: $${priceB.toFixed(2)} ÷ ${qtyB} = ?`,
    explanation: `Option A is $${upA.toFixed(2)} each. Option B is $${upB.toFixed(2)} each. ${cheaperLabel} costs less per ${ctx.unitNoun}, so it's the better buy.`,
    options: ['Option A', 'Option B'],
    correctAnswer: cheaperLabel,
  };
}

// Q4: Speed, Distance & Time
function genQ4(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const speedOptions = rangeForDiff(diff, [[10, 20, 30, 40], [30, 40, 50, 60], [45, 55, 60, 75]]);
  const timeOptions = rangeForDiff(diff, [[2, 3, 4], [2, 3, 4, 5], [3, 4, 5, 6]]);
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
    explanation = `Speed = Distance ÷ Time = ${distance} ÷ ${time} = ${speed} km/h.`;
  } else {
    questionText = `A ${ctx.vehicle} ${ctx.emoji} needs to travel ${distance} km at ${speed} km/h. How many hours will it take?`;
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

// Q5: Grade 5 Ratio scaling
function genQ5(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const RATIOS = rangeForDiff(diff, [
    [[1, 2], [2, 3], [1, 3], [3, 4]],
    [[2, 5], [3, 5], [1, 4], [2, 3]],
    [[3, 5], [4, 5], [2, 7], [3, 4]],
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
    hint1: `First find how many times bigger the batch is!`,
    hint2: missingSlot === 'scaledA'
      ? `${scaledB} ÷ ${b} = ${scaleFactor}, then ${a} × ${scaleFactor} = ?`
      : `${scaledA} ÷ ${a} = ${scaleFactor}, then ${b} × ${scaleFactor} = ?`,
    explanation: missingSlot === 'scaledA'
      ? `${scaledB} ÷ ${b} = ${scaleFactor}. Then ${a} × ${scaleFactor} = ${scaledA} ${ctx.ratioAName}.`
      : `${scaledA} ÷ ${a} = ${scaleFactor}. Then ${b} × ${scaleFactor} = ${scaledB} ${ctx.ratioBName}.`,
    ...fmtPlainOpts(generateNumericOptions(correct, diff, 1), correct),
  };
}

// Q6: Grade 5 Profit & Loss
function genQ6(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const costOptions = rangeForDiff(diff, [[5, 8, 10, 12], [12, 15, 18, 20], [20, 25, 30, 40]]);
  const changeOptions = rangeForDiff(diff, [[2, 3, 4], [4, 6, 8], [6, 8, 10, 12]]);
  const cost = pick(costOptions);
  const isProfit = Math.random() < 0.7;
  const change = pick(changeOptions);
  const sellingPrice = isProfit ? cost + change : Math.max(2, cost - change);
  const resultLabel = isProfit ? 'Profit' : 'Loss';
  const resultValue = Math.abs(sellingPrice - cost);

  const missingSlot = Math.random() < 0.65 ? 'result' : 'selling';
  let correct, questionText, hint1, hint2, explanation, legs, topLabel, topValue;

  if (missingSlot === 'result') {
    correct = resultValue;
    questionText = `A stall spends $${cost} (cost) on this ${ctx.item} ${ctx.emoji} and sells it for $${sellingPrice}. What is the ${resultLabel.toLowerCase()}?`;
    hint1 = isProfit ? `Profit = Selling Price − Cost.` : `Loss = Cost − Selling Price.`;
    hint2 = isProfit ? `$${sellingPrice} − $${cost} = ?` : `$${cost} − $${sellingPrice} = ?`;
    explanation = isProfit
      ? `Selling Price − Cost = $${sellingPrice} − $${cost} = $${resultValue} profit.`
      : `Cost − Selling Price = $${cost} − $${sellingPrice} = $${resultValue} loss.`;
    topLabel = resultLabel; topValue = `$${resultValue}`;
    legs = [
      { slot: 'cost', label: 'Cost', value: `$${cost}` },
      { slot: 'selling', label: 'Selling', value: `$${sellingPrice}` },
    ];
  } else {
    correct = sellingPrice;
    questionText = `A stall spends $${cost} (cost) on this ${ctx.item} ${ctx.emoji} and makes a ${resultLabel.toLowerCase()} of $${resultValue}. What was the selling price?`;
    hint1 = isProfit ? `Selling Price = Cost + Profit.` : `Selling Price = Cost − Loss.`;
    hint2 = isProfit ? `$${cost} + $${resultValue} = ?` : `$${cost} − $${resultValue} = ?`;
    explanation = isProfit
      ? `Cost + Profit = $${cost} + $${resultValue} = $${sellingPrice}.`
      : `Cost − Loss = $${cost} − $${resultValue} = $${sellingPrice}.`;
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

// Q7: True / False — Grade 5 concept checks (positive prices guaranteed!)
const CONCEPT_STATEMENTS = [
  { text: 'To find a sale price after a discount, you subtract the discount from the original price.', answer: 'True',
    explanation: 'Sale Price = Original Price − Discount, so subtracting is right!' },
  { text: 'If a $40 item is 50% off, the sale price is still $40.', answer: 'False',
    explanation: '50% of $40 is $20, so the sale price is $40 − $20 = $20.' },
  { text: 'Profit is found by adding the cost and the selling price together.', answer: 'False',
    explanation: 'Profit = Selling Price − Cost. Subtracting cost from sales shows what you earned.' },
  { text: 'Distance equals Speed multiplied by Time.', answer: 'True',
    explanation: 'Distance = Speed × Time! For example, 40 km/h × 3 h = 120 km.' },
  { text: 'If a car drives faster, it takes less time to travel the same distance.', answer: 'True',
    explanation: 'A faster speed covers the same distance in fewer hours.' },
  { text: 'Two deals with the same total price always cost the same per item.', answer: 'False',
    explanation: 'Unit price depends on quantity too — getting more items for the same price makes each item cheaper!' },
  { text: 'A business has a loss when its selling money is less than its supply cost.', answer: 'True',
    explanation: 'Loss happens when Cost > Revenue — you spent more than you earned.' },
];

function genQ7(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const useNumeric = Math.random() < 0.5;

  if (useNumeric) {
    const PAIRS = [[40, 25], [60, 25], [80, 25], [40, 50], [60, 50], [100, 20]];
    const [original, percent] = pick(PAIRS);
    const discountAmt = (original * percent) / 100;
    const realSale = original - discountAmt;
    const isTrue = Math.random() < 0.5;
    const wrongOffset = pick([5, 10, -5].filter((o) => realSale + o > 0));
    const shownSale = isTrue ? realSale : realSale + (wrongOffset || 5);

    return {
      id, type: 'true_false_reallife', world: worldId, difficulty: diff,
      missingSlot: 'none',
      questionText: `This ${ctx.item} ${ctx.emoji} costs $${original} and is ${percent}% off. Maya says the sale price is $${shownSale}. True or False?`,
      visual: 'sentence',
      hint1: `Find ${percent}% of $${original}, then subtract it from $${original}.`,
      hint2: `${percent}% of $${original} = $${discountAmt}, so $${original} − $${discountAmt} = ?`,
      explanation: `${percent}% of $${original} = $${discountAmt}, so the real sale price is $${realSale}. The statement is ${isTrue ? 'True ✓' : 'False ✗'}.`,
      options: ['True', 'False'],
      correctAnswer: isTrue ? 'True' : 'False',
    };
  }

  const s = pick(CONCEPT_STATEMENTS);
  return {
    id, type: 'true_false_reallife', world: worldId, difficulty: diff,
    missingSlot: 'none',
    questionText: `In ${WORLDS[worldId].name} ${ctx.emoji}, Ollie says: "${s.text}" True or False?`,
    visual: 'sentence',
    hint1: `Think about how discounts, rates, and profit work in real life.`,
    hint2: `Test the sentence with easy numbers like $20 or 10 km/h!`,
    explanation: s.explanation,
    options: ['True', 'False'],
    correctAnswer: s.answer,
  };
}

// Q8: Real-World Grade 5 Word Problem (Real bills $20 / $50 / $100!)
function genQ8(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const name = pick(NAMES);
  const useShopping = Math.random() < 0.5;

  if (useShopping) {
    const PAIRS = rangeForDiff(diff, [
      [[20, 50], [40, 25], [20, 10]],
      [[40, 25], [60, 25], [50, 20]],
      [[60, 25], [80, 25], [100, 20]],
    ]);
    const [original, percent] = pick(PAIRS);
    const discountAmt = (original * percent) / 100;
    const salePrice = original - discountAmt;
    const paid = [20, 50, 100].find((b) => b > salePrice) || 100;
    const change = paid - salePrice;

    return {
      id, type: 'word_problem_reallife', world: worldId, difficulty: diff,
      missingSlot: 'change',
      questionText: `${name} buys this ${ctx.item} ${ctx.emoji} for $${original} with ${percent}% off, and pays with a $${paid} bill. How much change should ${name} get back?`,
      visual: 'sentence',
      hint1: `First find the sale price: ${percent}% of $${original} is $${discountAmt}.`,
      hint2: `Sale price = $${original} − $${discountAmt} = $${salePrice}. Change = $${paid} − $${salePrice} = ?`,
      explanation: `Discount = $${discountAmt}. Sale price = $${salePrice}. Change = $${paid} − $${salePrice} = $${change}.`,
      ...fmtMoneyOpts(generateMoneyOptions(change, diff), change),
    };
  }

  const speed = pick([10, 20, 30, 40]);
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
    explanation: `Speed = ${speed} km/h. Time for ${dist2} km = ${dist2} ÷ ${speed} = ${time2} hours.`,
    ...fmtUnitOpts(generateNumericOptions(time2, diff, 1), time2, 'h'),
  };
}

// Q9: Identify the Math Tool
const SCENARIO_BANK = [
  { text: 'finding how much you save when a price is marked down by a percent', answer: 'Percentage Discount' },
  { text: 'finding the total bill after adding a percent tip or fee', answer: 'Percentage Increase' },
  { text: 'figuring out how fast something is moving from distance and time', answer: 'Rate (Speed)' },
  { text: 'scaling a recipe up while keeping the same taste', answer: 'Ratio' },
  { text: 'finding out whether a market stall made or lost money', answer: 'Profit & Loss' },
  { text: 'comparing two pack sizes to see which costs less per item', answer: 'Unit Rate' },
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
    questionText: `At the ${ctx.item} ${ctx.emoji} stand, you need help ${s.text}. Which math tool fits best?`,
    visual: 'sentence',
    hint1: `Think: is it percent savings, speed rate, recipe ratio, unit price, or profit & loss?`,
    hint2: `Match the clue words in the sentence to the math tool.`,
    explanation: `This uses ${s.answer} — because it is about ${s.text}.`,
    options,
    correctAnswer: s.answer,
  };
}

// Q10: Average (Mean) — guaranteed integer mean!
function genQ10(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const meanChoices = rangeForDiff(diff, [[5, 6, 8, 10], [10, 12, 14, 16], [15, 18, 20, 24]]);
  const mean = pick(meanChoices);
  const delta1 = pick([1, 2, 3]);
  const delta2 = pick([1, 2, 3]);
  const v1 = mean - delta1;
  const v2 = mean + delta1 + delta2;
  const v3 = mean - delta2;
  const valsArr = shuffleArray([v1, v2, v3]);

  const vals = { v1: valsArr[0], v2: valsArr[1], v3: valsArr[2] };
  const slots = ['v1', 'v2', 'v3'];
  const missingSlot = Math.random() < 0.55 ? 'mean' : pick(slots);
  let correct, questionText, hint1, hint2, explanation;

  if (missingSlot === 'mean') {
    correct = mean;
    questionText = `Over 3 ${ctx.statActivity} ${ctx.emoji}, the ${ctx.statNoun} were ${vals.v1}, ${vals.v2}, and ${vals.v3}. What is the average (mean)?`;
    hint1 = `Mean = sum of all 3 numbers ÷ 3.`;
    hint2 = `(${vals.v1} + ${vals.v2} + ${vals.v3}) ÷ 3 = ${mean * 3} ÷ 3 = ?`;
    explanation = `(${vals.v1} + ${vals.v2} + ${vals.v3}) ÷ 3 = ${mean * 3} ÷ 3 = ${mean}.`;
  } else {
    correct = vals[missingSlot];
    const knownVals = slots.filter((s) => s !== missingSlot).map((s) => vals[s]);
    questionText = `Over 3 ${ctx.statActivity} ${ctx.emoji}, the average ${ctx.statNoun} was ${mean}. Two values were ${knownVals[0]} and ${knownVals[1]}. What was the third value?`;
    hint1 = `Total of 3 values = Mean × 3.`;
    hint2 = `${mean} × 3 = ${mean * 3}, then subtract ${knownVals[0]} and ${knownVals[1]}.`;
    explanation = `Total = ${mean} × 3 = ${mean * 3}. Third value = ${mean * 3} − ${knownVals[0]} − ${knownVals[1]} = ${correct}.`;
  }

  const average = {
    values: [
      { slot: 'v1', label: `${ctx.statSingular} 1`, value: vals.v1 },
      { slot: 'v2', label: `${ctx.statSingular} 2`, value: vals.v2 },
      { slot: 'v3', label: `${ctx.statSingular} 3`, value: vals.v3 },
    ],
    meanLabel: 'Mean', meanValue: mean, missing: missingSlot, unit: '',
  };

  return {
    id, type: 'average_reallife', world: worldId, difficulty: diff,
    v1: vals.v1, v2: vals.v2, v3: vals.v3, mean, missingSlot,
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
  first_solve:    (s) => (s.totalCorrect ?? s.totalScore ?? 0) > 0,
  hot_streak:     (s) => (s.bestStreak ?? s.maxStreak ?? 0) >= 5,
  mission_star:   (s) => Array.isArray(s.simCompleted) ? s.simCompleted.every(Boolean) : Boolean(s.simulateDone),
  math_master:    (s) => (s.totalAnswered ?? s.totalQuestions ?? 0) > 0 && (s.totalCorrect ?? s.totalScore ?? 0) / (s.totalAnswered ?? s.totalQuestions ?? 1) >= 0.8,
  perfect_score:  (s) => Array.isArray(s.worldResults) && s.worldResults.some((w) => w === 3 || (w && w.correct === w.total)),
  boss_slayer:    (s) => (s.bossesDefeated ?? 0) > 0 || Boolean(s.bossWon),
  full_journey:   (s) => Boolean(s.journeyComplete || s.reflectDone),
};

export function checkBadges(sessionState) {
  const already = new Set(sessionState.badges || []);
  return BADGES.filter((b) => !already.has(b.id) && BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false);
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
