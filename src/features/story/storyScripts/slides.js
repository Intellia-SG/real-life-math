// src/features/story/storyScripts/slides.js
// Strictly 3 Sections (A, B, C) aligned 1-to-1 with Simulate Stations (A, B, C) for Grade 5!

export const STORY_SLIDES = [
  {
    section: 'A',
    panel: 1,
    title: 'Section A: Smart Shopping & Percent Discounts',
    text: "Maya and Theo walked into the School Fair Gear Booth (Booth A). Maya spotted a $60 adventure jacket with a bright '25% OFF' tag, next to backpacks, caps, and sneakers. Ollie the Owl showed them the Grade 6 trick: 25% means one quarter (÷ 4), so 25% of $60 is $15 saved — making the real sale price $60 − $15 = $45! And when comparing multi-packs, dividing Total Price ÷ Quantity reveals the Unit Price so you always pick the better buy.",
    highlight: 'Discount = Percent × Price · Sale Price = Price − Discount · Unit Price = Total ÷ Qty',
    character: 'Maya',
    characterEmoji: '👧',
    image: '/assets/story/story_a.jpg',
    imageAlt: 'Maya and Theo at the School Fair Gear Booth examining a $60 jacket marked 25% OFF',
    imageBg: '#2d1b6b',
    imageEmoji: '🛍️',
    bubble: '25% off a $60 jacket saves $15, so we only pay $45 — and $5 change from a $50 bill!'
  },
  {
    section: 'B',
    panel: 2,
    title: 'Section B: Market Stall Profit & Loss',
    text: "Next stop: Booth B, Maya and Theo's Fair Bake & Lemonade Stall! Before opening, they spent $20 on fresh lemons, baking cups, and booth supplies. At the stall, fresh Lemonade sells for $3 a cup, Cupcakes sell for $4, and Blueberry Muffins sell for $5. Ollie explained the business rule: add up all customer sales to find Revenue. When Revenue is greater than Cost, you make a Profit! When Cost is greater than Revenue, you have a Loss.",
    highlight: 'Revenue = Price × Qty Sold · Profit = Revenue − Cost (or Loss when Cost > Revenue)',
    character: 'Ollie the Owl',
    characterEmoji: '🦉',
    image: '/assets/story/story_b.jpg',
    imageAlt: 'Maya, Theo, and Ollie at the Lemonade $3 and Cupcake $4 market stall with a cash register and ledger',
    imageBg: '#1a0f4e',
    imageEmoji: '💰',
    bubble: 'Track every sale and supply receipt! Profit = Total Sales − Total Expenses.'
  },
  {
    section: 'C',
    panel: 3,
    title: 'Section C: Rocket Launch Speed, Distance & Time',
    text: "Final stop: Booth C, the Science Fair Rocket Launchpad! Theo needs to launch test rockets to three targets: a Weather Balloon (120 km), a Satellite (240 km), and the Moon Relay (300 km). Ollie showed how Speed, Distance, and Time connect: Distance = Speed × Time! At 40 km/h for 3 hours, the rocket travels 40 × 3 = 120 km. And to find missing hours or speed, just divide: Time = Distance ÷ Speed, and Speed = Distance ÷ Time!",
    highlight: 'Distance = Speed × Time · Time = Distance ÷ Speed · Speed = Distance ÷ Time',
    character: 'Theo',
    characterEmoji: '👦',
    image: '/assets/story/story_c.jpg',
    imageAlt: 'Theo, Maya, and Ollie at the Science Fair Rocket Launchpad with speedometer and distance chart',
    imageBg: '#0d0a2e',
    imageEmoji: '🚀',
    bubble: 'Multiply speed by hours for distance — and pack enough fuel cells for every hour!'
  }
];
