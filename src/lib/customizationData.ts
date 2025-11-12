import { Hat, Accessory, Pattern, Trail } from "./types";

// ENHANCED: Complete hat collection with prices for purchase
export const availableHats: Hat[] = [
  // COMMON HATS - Affordable for everyone
  // {
  //   id: 'seaweed-headband',
  //   name: 'Kelp Forest Headband',
  //   type: 'headband',
  //   rarity: 'common',
  //   description: 'Eco-friendly headband woven from the finest kelp strands',
  //   color: '#10B981',
  //   secondaryColor: '#34D399',
  //   icon: 'headband',
  //   unlockMethod: 'purchase',
  //   price: 5, // $5 = 1000 points
  //   isUnlocked: false
  // },
  {
    id: 'sailor-hat',
    name: 'Traditional Sailor Hat',
    type: 'cap',
    rarity: 'common',
    description: 'Classic white sailor hat for the distinguished fish',
    color: '#F8FAFC',
    secondaryColor: '#1E40AF',
    icon: 'cap',
    unlockMethod: 'purchase',
    price: 5, // $6 = 1200 points
    isUnlocked: false
  },
  {
    id: 'ocean-cap',
    name: 'Ocean Explorer Cap',
    type: 'cap',
    rarity: 'common',
    description: 'Classic cap for underwater adventures and exploration',
    color: '#3B82F6',
    secondaryColor: '#1E40AF',
    icon: 'cap',
    unlockMethod: 'purchase',
    price: 8, // $8 = 1600 points
    isUnlocked: false
  },

  // RARE HATS - Premium options
  {
    id: 'pearl-tiara',
    name: 'Abyssal Pearl Tiara',
    type: 'crown',
    rarity: 'rare',
    description: 'Elegant tiara crafted from rare deep-sea pearls that glow in the dark',
    color: '#F8FAFC',
    secondaryColor: '#67E8F9',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 15, // $15 = 3000 points
    isUnlocked: false
  },
  {
    id: 'coral-crown',
    name: 'Living Coral Crown',
    type: 'crown',
    rarity: 'rare',
    description: 'Magnificent crown that grows and changes with living coral formations',
    color: '#F97316',
    secondaryColor: '#FB923C',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 18, // $18 = 3600 points
    isUnlocked: false
  },
  {
    id: 'crystal-helmet',
    name: 'Crystal Diving Helmet',
    type: 'helmet',
    rarity: 'rare',
    description: 'Transparent crystal helmet that provides perfect underwater vision',
    color: '#8B5CF6',
    secondaryColor: '#A78BFA',
    icon: 'helmet',
    unlockMethod: 'purchase',
    price: 20, // $20 = 4000 points
    isUnlocked: false
  },

  // EPIC HATS - High-end luxury
  {
    id: 'neptune-crown',
    name: 'Crown of the Sea King',
    type: 'crown',
    rarity: 'epic',
    description: 'The legendary crown of Neptune himself, grants dominion over all sea creatures',
    color: '#06B6D4',
    secondaryColor: '#0891B2',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 35, // $35 = 7000 points
    isUnlocked: false
  },
  {
    id: 'poseidon-helmet',
    name: 'Poseidon\'s War Helmet',
    type: 'helmet',
    rarity: 'epic',
    description: 'Divine war helmet blessed by Poseidon for underwater battles',
    color: '#1E40AF',
    secondaryColor: '#3B82F6',
    icon: 'helmet',
    unlockMethod: 'purchase',
    price: 40, // $40 = 8000 points
    isUnlocked: false
  },
  {
    id: 'storm-crown',
    name: 'Crown of Ocean Storms',
    type: 'crown',
    rarity: 'epic',
    description: 'Powerful crown that commands the fury of ocean storms and lightning',
    color: '#4C1D95',
    secondaryColor: '#7C3AED',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 45, // $45 = 9000 points
    isUnlocked: false
  },

  // LEGENDARY HATS - Ultimate luxury
  {
    id: 'kraken-crown',
    name: 'Crown of the Ancient Kraken',
    type: 'crown',
    rarity: 'legendary',
    description: 'Forged from the tentacles of the legendary Kraken, grants immense power and respect',
    color: '#1F2937',
    secondaryColor: '#8B5CF6',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 100, // $100 = 20000 points
    isUnlocked: false
  },
  {
    id: 'golden-trident-crown',
    name: 'Golden Trident Crown of Atlantis',
    type: 'crown',
    rarity: 'legendary',
    description: 'The ultimate crown from the lost city of Atlantis, radiates divine ocean energy',
    color: '#F59E0B',
    secondaryColor: '#EF4444',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 150, // $150 = 30000 points
    isUnlocked: false
  },
  {
    id: 'ocean-gods-crown',
    name: 'Crown of the Ocean Gods',
    type: 'crown',
    rarity: 'legendary',
    description: 'The most powerful crown in existence, worn only by the supreme rulers of all oceans',
    color: '#0F172A',
    secondaryColor: '#F59E0B',
    icon: 'crown',
    unlockMethod: 'purchase',
    price: 200, // $200 = 40000 points
    isUnlocked: false
  }
];

// ENHANCED: More desirable accessories with prices
export const availableAccessories: Accessory[] = [
  // COMMON ACCESSORIES
  {
    id: 'seashell-necklace',
    name: 'Enchanted Seashell Necklace',
    type: 'necklace',
    rarity: 'common',
    description: 'Beautiful necklace made from magical singing seashells',
    color: '#FEF3C7',
    secondaryColor: '#F59E0B',
    icon: 'necklace',
    unlockMethod: 'purchase',
    price: 4, // $4 = 800 points
    isUnlocked: false
  },
  {
    id: 'basic-glasses',
    name: 'Ocean Explorer Goggles',
    type: 'glasses',
    rarity: 'common',
    description: 'Basic underwater goggles for clear vision while swimming',
    color: '#3B82F6',
    secondaryColor: '#1E40AF',
    icon: 'glasses',
    unlockMethod: 'purchase',
    price: 6, // $6 = 1200 points
    isUnlocked: false
  },

  // RARE ACCESSORIES
  {
    id: 'pearl-necklace',
    name: 'Luminous Pearl Necklace',
    type: 'necklace',
    rarity: 'rare',
    description: 'Exquisite necklace strung with bioluminescent pearls that pulse with ocean magic',
    color: '#F8FAFC',
    secondaryColor: '#67E8F9',
    icon: 'necklace',
    unlockMethod: 'purchase',
    price: 12, // $12 = 2400 points
    isUnlocked: false
  },
  {
    id: 'crystal-glasses',
    name: 'Mystic Crystal Glasses',
    type: 'glasses',
    rarity: 'rare',
    description: 'Magical glasses that reveal hidden treasures and secret underwater passages',
    color: '#8B5CF6',
    secondaryColor: '#A78BFA',
    icon: 'glasses',
    unlockMethod: 'purchase',
    price: 15, // $15 = 3000 points
    isUnlocked: false
  },

  // EPIC ACCESSORIES
  {
    id: 'golden-fins',
    name: 'Poseidon\'s Golden Fins',
    type: 'fins',
    rarity: 'epic',
    description: 'Divine fins blessed by Poseidon himself, grant incredible swimming speed and grace',
    color: '#F59E0B',
    secondaryColor: '#D97706',
    icon: 'fins',
    unlockMethod: 'purchase',
    price: 30, // $30 = 6000 points
    isUnlocked: false
  },

  // LEGENDARY ACCESSORIES
  {
    id: 'trident-necklace',
    name: 'Miniature Trident of Power',
    type: 'necklace',
    rarity: 'legendary',
    description: 'A perfectly crafted miniature of Neptune\'s trident, channels the power of the seas',
    color: '#06B6D4',
    secondaryColor: '#0891B2',
    icon: 'necklace',
    unlockMethod: 'purchase',
    price: 80, // $80 = 16000 points
    isUnlocked: false
  },
  {
    id: 'cosmic-glasses',
    name: 'Glasses of Infinite Ocean Wisdom',
    type: 'glasses',
    rarity: 'legendary',
    description: 'Mystical glasses that reveal the secrets of the universe and all ocean knowledge',
    color: '#1E1B4B',
    secondaryColor: '#312E81',
    icon: 'glasses',
    unlockMethod: 'purchase',
    price: 120, // $120 = 24000 points
    isUnlocked: false
  }
];

export const availablePatterns: Pattern[] = [
  {
    id: 'tiger-stripes',
    name: 'Tiger Stripes',
    type: 'stripes',
    rarity: 'common',
    description: 'Bold tiger-like stripes',
    unlockMethod: 'game',
    isUnlocked: false
  },
  {
    id: 'leopard-spots',
    name: 'Leopard Spots',
    type: 'spots',
    rarity: 'rare',
    description: 'Elegant leopard-style spots',
    unlockMethod: 'game',
    isUnlocked: false
  },
  {
    id: 'rainbow-gradient',
    name: 'Rainbow Gradient',
    type: 'gradient',
    rarity: 'epic',
    description: 'Beautiful rainbow color transition',
    unlockMethod: 'achievement',
    isUnlocked: false
  }
];

export const availableTrails: Trail[] = [
  {
    id: 'bubble-trail',
    name: 'Bubble Trail',
    type: 'bubbles',
    rarity: 'common',
    description: 'Leaves a trail of bubbles while swimming',
    color: '#67E8F9',
    unlockMethod: 'game',
    isUnlocked: true // Start with one unlocked
  },
  {
    id: 'sparkle-trail',
    name: 'Sparkle Trail',
    type: 'sparkles',
    rarity: 'rare',
    description: 'Magical sparkles follow your fish',
    color: '#F59E0B',
    unlockMethod: 'game',
    isUnlocked: false
  },
  {
    id: 'heart-trail',
    name: 'Heart Trail',
    type: 'hearts',
    rarity: 'epic',
    description: 'Spreads love with a trail of hearts',
    color: '#EC4899',
    unlockMethod: 'achievement',
    isUnlocked: false
  }
];