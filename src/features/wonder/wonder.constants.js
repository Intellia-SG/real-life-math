// src/features/wonder/wonder.constants.js
export const WONDER_QUESTIONS = [
  {
    id: 'discount',
    emoji: '🏷️',
    badge: 'Mystery 1 · Smart Shopping',
    question: 'A $60 jacket is 25% off. How much money do you save?',
    visualLeft: { label: 'Original Tag', value: '$60', sub: '100% full price', tone: 'purple' },
    visualMid: { label: '25% Discount', value: '− $15', sub: '1/4 of $60 saved!', tone: 'amber' },
    visualRight: { label: 'Sale Price', value: '$45', sub: 'What you pay', tone: 'emerald' },
    subtext: 'Percentages show up every time you shop — knowing them means you never overpay!',
    ollieQuote: '"25% is just one quarter (÷ 4)! Once you know that, discounts are a breeze."',
  },
  {
    id: 'profit',
    emoji: '🧁',
    badge: 'Mystery 2 · Market Stall',
    question: 'You spend $20 on cupcake supplies and sell $32 worth of treats. Profit or Loss?',
    visualLeft: { label: 'Money Spent', value: '$20', sub: 'Supplies & booth', tone: 'rose' },
    visualMid: { label: 'Sales Earned', value: '$32', sub: 'Into cash box', tone: 'amber' },
    visualRight: { label: 'Profit Earned', value: '+ $12', sub: '$32 − $20 = $12', tone: 'emerald' },
    subtext: 'Every business — even a Grade 5 school bake sale — depends on tracking profit and loss!',
    ollieQuote: '"Revenue minus expenses tells a business owner whether their stall is earning money!"',
  },
  {
    id: 'rate',
    emoji: '🚀',
    badge: 'Mystery 3 · Speed & Distance',
    question: 'A model rocket flies at 40 km/h for 3 hours. How far does it travel?',
    visualLeft: { label: 'Speed Rate', value: '40 km/h', sub: '40 km each hour', tone: 'cyan' },
    visualMid: { label: 'Flight Time', value: '3 Hours', sub: '40 + 40 + 40', tone: 'amber' },
    visualRight: { label: 'Total Distance', value: '120 km', sub: 'Speed × Time', tone: 'emerald' },
    subtext: 'The exact same math from your classroom powers real missions — on the road and in space!',
    ollieQuote: '"Speed is distance per hour. Multiply by the hours to find how far you go!"',
  },
];

export const WONDER_REACTIONS = [
  { id: 'wonder', icon: '🤔', label: 'I Wonder!' },
  { id: 'know',   icon: '💡', label: 'I Know This!' },
  { id: 'wow',    icon: '😲', label: 'Cool Math!' },
];
