// src/utils/narration.js — Alice voice narration scripts for every phase (Grade 5 Real-Life Math)

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [
    cheer("Welcome to Real-Life Math Quest! Join Maya, Theo, and Ollie the Owl as we solve shopping deals, market stall profits, and rocket launches using Grade 6 math!")
  ];
}

// ─── WONDER ───────────────────────────────────────────────────────────────
export function wonderNarration(questionIdx = 0) {
  const scripts = [
    [
      ask("Hmm, I wonder! A sixty-dollar jacket at the school fair is twenty-five percent off. How much money do you save, and what do you pay?"),
      think("Percentages show up every time you shop. Knowing how to find twenty-five percent means you never overpay!")
    ],
    [
      ask("Hmm, I wonder! Maya and Theo spend twenty dollars on lemonade and cupcake supplies, then sell thirty-two dollars worth of treats. Did they make a profit or a loss?"),
      think("Every real business tracks cost versus money earned so they know if they made a profit!")
    ],
    [
      ask("Hmm, I wonder! A model rocket flies at forty kilometers per hour for three hours. How far does it travel?"),
      think("Speed is just distance each hour. Multiply speed by time to find the total distance!")
    ]
  ];
  return scripts[questionIdx] || scripts[0];
}

// ─── STORY (3 SECTIONS: A, B, C) ─────────────────────────────────────────
export function storyNarration(slideIdx) {
  const slides = [
    [
      say("Section A: Smart Shopping and Percent Discounts. Maya and Theo arrive at the School Fair Gear Booth and spot a sixty-dollar jacket marked twenty-five percent off. Twenty-five percent means one quarter of the price, which is fifteen dollars off, so the jacket costs forty-five dollars!"),
      emphasize("Key takeaway: Find the discount amount first, then subtract from the original price. And compare unit prices so you always pick the better buy!")
    ],
    [
      say("Section B: Market Stall Profit and Loss. Next, Maya and Theo open their Lemonade and Cupcake Stall. They spend twenty dollars on supplies and booth rent. Lemonade sells for three dollars and cupcakes sell for four dollars. When total sales beat total costs, you earn a profit!"),
      emphasize("Key takeaway: Profit equals total sales minus total costs. If costs are higher than sales, you have a loss!")
    ],
    [
      say("Section C: Rocket Launch Speed, Distance, and Time. At the Science Fair Launchpad, Theo plans a rocket flight. Distance equals speed times time. Flying at forty kilometers per hour for three hours covers one hundred twenty kilometers!"),
      celebrate("Key takeaway: Multiply speed by time to find distance, or divide distance by speed or time to find the missing part. Now let's enter the Simulation Lab!")
    ]
  ];
  return slides[slideIdx] || slides[0];
}

// ─── SIMULATE (3 STATIONS: A, B, C) ──────────────────────────────────────
export function simStationNarration(stationIdx) {
  const stations = [
    [
      say("Welcome to Station A: Fairground Gear Shop!"),
      instruct("Select the matching item right from the shop shelf, calculate the percent discount or unit price, and check the customer's change!")
    ],
    [
      say("Welcome to Station B: Maya and Theo's Market Stall!"),
      instruct("Tap the food items on the stall counter to fill each customer order, add up the bill, and compare revenue against your stall expenses!")
    ],
    [
      say("Welcome to Station C: Rocket Launchpad Control!"),
      instruct("Pick your space target, choose the right rocket speed and flight hours to match the target distance, load the fuel cells, and launch!")
    ]
  ];
  return stations[stationIdx] || stations[0];
}

export function simFeedbackNarration(key) {
  const map = {
    shop_item_right: cheer("Great pick! Now work out the discount and sale price on the register."),
    shop_round_done: celebrate("Checkout complete! That receipt adds up perfectly."),
    stall_order_right: cheer("Order packed! Now check your register and figure out your profit or loss."),
    stall_round_done: celebrate("Great stall management! Your math ledger is spot on."),
    space_launch: celebrate("Three, two, one, liftoff! Your rocket reached the exact target distance!"),
    station_complete: celebrate("Station complete! You solved every real-world Grade 6 challenge!"),
  };
  return map[key] ? [map[key]] : [];
}

// ─── PRACTICE ─────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember, turn the story into a math sentence first."),
  think("Almost! Double-check your percent, rate, or profit calculation and try again."),
];

export function playHintNarration(hintText) {
  return [think(hintText || "Turn the real-life story into a math sentence step by step.")];
}

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer five questions with three lives to defeat the boss and claim your badge!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! Amazing Grade 6 math power!")];
}

export function worldCompleteNarration() {
  return [celebrate("World complete! Awesome job solving real-life math problems!")];
}

// ─── REFLECT ──────────────────────────────────────────────────────────────
export function reflectNarration() {
  return [
    say("Welcome to the Reflect Phase! Complete the three quick recap questions and share what you learned with Ollie the Owl.")
  ];
}

export function celebrationNarration() {
  return [
    celebrate("Congratulations! You completed the Grade 6 Real-Life Math Quest! You are officially a Real-Life Math Champion!")
  ];
}
