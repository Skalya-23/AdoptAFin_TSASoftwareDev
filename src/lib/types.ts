
export interface PaymentHistory {
  id: number;
  userEmail: string;
  amountPaid: number;
  purchaseDate: string;
  type: 'adopted' | 'donated' | 'credit balance';
  details: string;
}

export interface FishItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};


export const dummyFishItems: FishItem[] = [
  {
    id: "1",
    name: "Spicy Tuna Roll",
    price: 12.99,
    image: "https://source.unsplash.com/random/300x300/?sushi,tuna",
    quantity: 1
  },
  {
    id: "2",
    name: "Vegan Buddha Bowl",
    price: 9.99,
    image: "https://source.unsplash.com/random/300x300/?vegan,bowl",
    quantity: 1
  },
  {
    id: "3",
    name: "Classic Cheeseburger",
    price: 10.49,
    image: "https://source.unsplash.com/random/300x300/?burger,cheese",
    quantity: 1
  },
  {
    id: "4",
    name: "Margherita Pizza",
    price: 11.75,
    image: "https://source.unsplash.com/random/300x300/?pizza,margherita",
    quantity: 1
  },
];


export interface Fish {
  id: string;
  name: string;
  species: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isUnlocked: boolean;
  price?: number;
  size: 'small' | 'medium' | 'large';
  sizeDetails: string;
  description: string;
  fun_fact?: string;
  habitat: string;
  distribution: string;
  temperature_range: string;
  diet: string;
  max_length: string;
  max_weight: string;
  lifespan: string;
  distinctiveFeatures: string[];
  conservation_status: string;
  conservation_details: string;
  conservationEfforts?: string;
  howToHelp?: string;
  interestingFacts?: string[];
  culturalSignificance?: string;
  behaviorDescription: string;
  social_behavior: string;
  reproduction: string;
  threats: string;
  swim_pattern: 'energetic' | 'gentle' | 'graceful';
  depth_range: string;
  realImage: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  // NEW CUSTOMIZATION PROPERTIES
  customization?: FishCustomization;
}

export interface Egg {
  id: string;
  type: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price: number;
  hatchChance: number;
  image: string;
  possibleSpecies: {
    name: string;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
  }[];
  description: string;
  hatchChances: {
    common: number;
    rare: number;
    epic: number;
    legendary: number;
  };
  name: string;
}

export interface CartItem {
  id: string;
  name: string;
  image: string;
  price: number;
  rarity: string;
  quantity: number;
  type: 'egg' | 'fish' | 'hat' | 'accessory' | 'hatCrate';
  item: Egg | Fish | Hat | Accessory | HatCrate;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface AdoptedFish {
  id: number;
  user_email: string;
  fish_id: string;
  name: string;
  species: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price: number;
  is_unlocked: boolean;
  size: 'small' | 'medium' | 'large';
  size_details: string;
  description: string;
  fun_fact: string;
  habitat: string;
  distribution: string;
  temperature_range: string;
  diet: string;
  max_length: string;
  max_weight: string;
  lifespan: string;
  conservation_status: string;
  conservation_details: string;
  behavior_description: string;
  social_behavior: string;
  reproduction: string;
  threats: string;
  swim_pattern: 'energetic' | 'gentle' | 'graceful'
  depth_range: string;
  real_image: string;
  distinctive_features: string[] | null;
  adopted_at: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
  };
  customizations?: FishCustomization;
  x: number;
  y: number;
}

export interface SimpleCheckoutFormData {
  name: string;
  email: string;
}

export interface GameStats {
  totalPoints: number;
  quizScore: number;
  memoryScore: number;
  identificationScore: number;
  gamesPlayed: number;
  perfectScores: number;
}

export interface IdentificationChallenge {
  id: string;
  fishId: string;
  fishImage: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}
export interface Hat {
  id: string;
  name: string;
  type: 'hat' | 'crown' | 'helmet' | 'cap' | 'headband';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  color: string;
  secondaryColor?: string;
  icon: string; // emoji or icon identifier
  unlockMethod: 'game' | 'purchase' | 'achievement' | 'random';
  price?: number;
  gameRequirement?: {
    game: 'quiz' | 'memory' | 'identification';
    minScore: number;
  };
  isUnlocked: boolean;
}

export interface Accessory {
  id: string;
  name: string;
  type: 'glasses' | 'necklace' | 'bow' | 'scarf' | 'fins' | 'tail';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  color: string;
  secondaryColor?: string;
  icon: string;
  unlockMethod: 'game' | 'purchase' | 'achievement' | 'random';
  price?: number;
  gameRequirement?: {
    game: 'quiz' | 'memory' | 'identification';
    minScore: number;
  };
  isUnlocked: boolean;
}

export interface Pattern {
  id: string;
  name: string;
  type: 'stripes' | 'spots' | 'gradient' | 'sparkles' | 'waves';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  unlockMethod: 'game' | 'purchase' | 'achievement' | 'random';
  isUnlocked: boolean;
}

export interface Trail {
  id: string;
  name: string;
  type: 'bubbles' | 'sparkles' | 'hearts' | 'stars' | 'rainbow';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  color: string;
  unlockMethod: 'game' | 'purchase' | 'achievement' | 'random';
  isUnlocked: boolean;
}

export interface FishCustomization {
  hat?: Hat;
  accessory?: Accessory;
  customColors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    glow?: string;
  };
  pattern?: Pattern;
  trail?: Trail;
}

// Removed duplicate interfaces - they are defined above

export interface EggType {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price: number;
  description: string;
  hatchChances: {
    common: number;
    rare: number;
    epic: number;
    legendary: number;
  };
  image: string;
  possibleSpecies: Fish[];
  type: 'egg' | 'hat' | 'accessory' | 'pattern' | 'trail';
  item: Egg | Hat | Accessory | Pattern | Trail;
}

export interface Creature {
  id: string;
  name: string;
  species: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  description: string;
  habitat: string;
  size: string;
  discoveredAt?: Date;
  isNew?: boolean;
}

// NEW: Hat Crate Type
export interface HatCrate {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  price: number;
  description: string;
  hatchChances: {
    common: number;
    rare: number;
    epic: number;
    legendary: number;
  };
}

export interface CheckoutFormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  nameOnCard: string;
  saveInfo: boolean;
  newsletter: boolean;
}

export interface GameStats {
  totalPoints: number;
  quizScore: number;
  memoryScore: number;
  identificationScore: number;
  gamesPlayed: number;
  perfectScores: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export interface MemoryCard {
  id: string;
  fishId: string;
  fishName: string;
  fishImage: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface IdentificationChallenge {
  id: string;
  fishId: string;
  fishImage: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

// NEW CUSTOMIZATION STORE INTERFACE
export interface CustomizationStore {
  ownedHats: Hat[];
  ownedAccessories: Accessory[];
  ownedPatterns: Pattern[];
  ownedTrails: Trail[];
}