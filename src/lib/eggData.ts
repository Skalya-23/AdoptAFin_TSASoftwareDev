import { Egg, Fish } from './types';
import { fishData } from './fishData';

export const eggData: Egg[] = [
  {
    id: 'egg-1',
    name: 'Coral Reef Egg',
    type: 'Coral Reef',
    rarity: 'common',
    price: 25,
    hatchChance: 85,
    hatchChances: { common: 75, rare: 18, epic: 6, legendary: 1 },
    description: 'A bright, bubbly egg filled with the most colorful fish from shallow tropical reefs.',
    possibleSpecies: [
      fishData.find(f => f.id === '1')!, // Azure Angelfish
      fishData.find(f => f.id === '2')!, // Crimson Clownfish
      fishData.find(f => f.id === '5')!, // Sapphire Surgeon
      fishData.find(f => f.id === '14')!, // Coral Crown Butterfly
      fishData.find(f => f.id === '16')!, // Neon Tetra School
      fishData.find(f => f.id === '23')!, // Royal Gramma
    ].filter(Boolean) as Fish[],
    image: '/eggs/coral-egg.svg'
  },
  {
    id: 'egg-2',
    name: 'Deep Ocean Egg',
    type: 'Deep Ocean',
    rarity: 'rare',
    price: 75,
    hatchChance: 70,
    hatchChances: { common: 50, rare: 30, epic: 19, legendary: 1 }, // buffed rare and epic
    description: 'Dark, mysterious, and teeming with bioluminescent creatures of the deep.',
    possibleSpecies: [
      fishData.find(f => f.id === '3')!, // Moonbeam Manta
      fishData.find(f => f.id === '4')!, // Phantom Jellyfish
      fishData.find(f => f.id === '10')!, // Starlight Pufferfish
      fishData.find(f => f.id === '13')!, // Electric Eel Ray
      fishData.find(f => f.id === '19')!, // Disco Wrasse
      fishData.find(f => f.id === '22')!, // Crystal Jellyfish
    ].filter(Boolean) as Fish[],
    image: '/eggs/deep-egg.svg'
  },
  {
    id: 'egg-3',
    name: 'Mystic Waters Egg',
    type: 'Mystic Waters',
    rarity: 'epic',
    price: 150,
    hatchChance: 60,
    hatchChances: { common: 35, rare: 30, epic: 34, legendary: 1 }, // better shot at epic
    description: 'Swirling with ethereal light, this egg holds magical marine marvels.',
    possibleSpecies: [
      fishData.find(f => f.id === '6')!, // Golden Seahorse
      fishData.find(f => f.id === '7')!, // Reef Guardian Shark
      fishData.find(f => f.id === '11')!, // Rainbow Mandarin
      fishData.find(f => f.id === '17')!, // Volcanic Lionfish
      fishData.find(f => f.id === '20')!, // Midnight Octopus
      fishData.find(f => f.id === '25')!, // Mandarin Dragonet
    ].filter(Boolean) as Fish[],
    image: '/eggs/mystic-egg.svg'
  },
  {
    id: 'egg-4',
    name: 'Legendary Depths Egg',
    type: 'Legendary Depths',
    rarity: 'legendary',
    price: 300,
    hatchChance: 45,
    hatchChances: { common: 25, rare: 30, epic: 15, legendary: 30 },
    description: 'Ancient beasts slumber within this mythical shell, waiting to be awakened.',
    possibleSpecies: [
      fishData.find(f => f.id === '8')!, // Celestial Nautilus
      fishData.find(f => f.id === '12')!, // Leviathan Whale Shark
      fishData.find(f => f.id === '18')!, // Arctic Beluga Whale
      fishData.find(f => f.id === '24')!, // Hammerhead Shark
    ].filter(Boolean) as Fish[],
    image: '/eggs/legendary-egg.svg'
  },
  {
    id: 'egg-5',
    name: 'Tropical Paradise Egg',
    type: 'Tropical Paradise',
    rarity: 'rare',
    price: 60,
    hatchChance: 75,
    hatchChances: { common: 55, rare: 25, epic: 5, legendary: 15 }, // fixed imbalance (rare/legendary too close)
    description: 'A vibrant egg bursting with the joy and life of sun-soaked reefs.',
    possibleSpecies: [
      fishData.find(f => f.id === '9')!, // Prism Parrotfish
      fishData.find(f => f.id === '15')!, // Emerald Grouper
      fishData.find(f => f.id === '21')!, // Sunset Moorish Idol
      fishData.find(f => f.id === '19')!, // Disco Wrasse
    ].filter(Boolean) as Fish[],
    image: '/eggs/tropical-egg.svg'
  },
  {
    id: 'egg-6',
    name: 'Ancient Seas Egg',
    type: 'Ancient Seas',
    rarity: 'epic',
    price: 200,
    hatchChance: 55,
    hatchChances: { common: 20, rare: 25, epic: 25, legendary: 30 }, // boosted epic odds, matches the tier
    description: 'From the abyss of time, this egg whispers the secrets of long-lost marine giants.',
    possibleSpecies: [
      fishData.find(f => f.id === '8')!, // Celestial Nautilus
      fishData.find(f => f.id === '7')!, // Reef Guardian Shark
      fishData.find(f => f.id === '24')!, // Hammerhead Shark
      fishData.find(f => f.id === '20')!, // Midnight Octopus
    ].filter(Boolean) as Fish[],
    image: '/eggs/ancient-egg.svg'
  }
];
