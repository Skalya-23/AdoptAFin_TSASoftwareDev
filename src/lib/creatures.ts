import { Creature } from "./types";

export const creatures: Creature[] = [
  // COMMON CREATURES - Match exact fish names
  {
    id: 'clownfish-1',
    name: 'Vibrant Clownfish',
    species: 'Amphiprion ocellatus',
    rarity: 'common',
    description: 'A vibrant and friendly clownfish with distinctive orange and white stripes.',
    habitat: 'Coral reefs and anemone gardens',
    size: 'Small (3-4 inches)'
  },
  {
    id: 'flying-fish-1',
    name: 'Flying Fish',
    species: 'Exocoetus volitans',
    rarity: 'common',
    description: 'Remarkable fish that can glide above water using enlarged fins as wings.',
    habitat: 'Open ocean surface waters',
    size: 'Small (7-12 inches)'
  },

  // RARE CREATURES - Match exact fish names
  {
    id: 'green-turtle-1',
    name: 'Green Sea Turtle',
    species: 'Chelonia mydas',
    rarity: 'rare',
    description: 'Ancient mariners named for their green fat, crucial to seagrass ecosystems.',
    habitat: 'Coastal areas and seagrass beds',
    size: 'Large (3-4 feet)'
  },
  {
    id: 'parrotfish-1',
    name: 'Rainbow Parrotfish',
    species: 'Scarus guacamaia',
    rarity: 'rare',
    description: 'Colorful reef fish that create sand beaches through their feeding habits.',
    habitat: 'Coral reefs and seagrass beds',
    size: 'Large (3-4 feet)'
  },
  {
    id: 'mahi-mahi-1',
    name: 'Mahi-Mahi',
    species: 'Coryphaena hippurus',
    rarity: 'rare',
    description: 'Vibrant golden fish prized for their acrobatic fights and beauty.',
    habitat: 'Open ocean warm waters',
    size: 'Medium (3-6 feet)'
  },

  // EPIC CREATURES - Match exact fish names
  {
    id: 'mandarin-1',
    name: 'Mandarin Dragonet',
    species: 'Synchiropus splendidus',
    rarity: 'epic',
    description: 'One of the most colorful fish in the ocean with psychedelic patterns.',
    habitat: 'Coral rubble and lagoons',
    size: 'Small (2-3 inches)'
  },
  {
    id: 'tiger-shark-1',
    name: 'Tiger Shark',
    species: 'Galeocerdo cuvier',
    rarity: 'epic',
    description: 'Known as the "wastebasket of the sea" for their indiscriminate appetite.',
    habitat: 'Tropical and subtropical waters',
    size: 'Large (10-14 feet)'
  },
  {
    id: 'hammerhead-1',
    name: 'Hammerhead Shark',
    species: 'Sphyrna mokarran',
    rarity: 'epic',
    description: 'Instantly recognizable sharks with exceptional sensory abilities.',
    habitat: 'Coastal warm waters',
    size: 'Large (13-20 feet)'
  },
  {
    id: 'bluefin-tuna-1',
    name: 'Atlantic Bluefin Tuna',
    species: 'Thunnus thynnus',
    rarity: 'epic',
    description: 'The Ferrari of the sea, capable of reaching incredible speeds.',
    habitat: 'Open ocean temperate waters',
    size: 'Large (6-10 feet)'
  },
  {
    id: 'blobfish-1',
    name: 'Blobfish',
    species: 'Psychrolutes marcidus',
    rarity: 'epic',
    description: 'Famous deep-sea fish perfectly adapted to extreme pressures.',
    habitat: 'Deep waters off Australia',
    size: 'Small (12 inches)'
  },
  {
    id: 'anglerfish-1',
    name: 'Deep Sea Anglerfish',
    species: 'Melanocetus johnsonii',
    rarity: 'epic',
    description: 'Masters of the deep with bioluminescent lures.',
    habitat: 'Deep ocean abyssal depths',
    size: 'Small (8 inches)'
  },
  {
    id: 'leafy-dragon-1',
    name: 'Leafy Sea Dragon',
    species: 'Phycodurus eques',
    rarity: 'epic',
    description: 'Ethereal creatures that look like floating seaweed.',
    habitat: 'Kelp forests and seagrass beds',
    size: 'Medium (8-10 inches)'
  },

  // LEGENDARY CREATURES - Match exact fish names
  {
    id: 'great-white-1',
    name: 'Great White Shark',
    species: 'Carcharodon carcharias',
    rarity: 'legendary',
    description: 'The apex predator of the ocean, essential to marine ecosystem balance.',
    habitat: 'Coastal surface waters',
    size: 'Large (15-20 feet)'
  },
  {
    id: 'whale-shark-1',
    name: 'Whale Shark',
    species: 'Rhincodon typus',
    rarity: 'legendary',
    description: 'The largest fish in the ocean, a gentle giant that feeds on plankton.',
    habitat: 'Open ocean warm waters',
    size: 'Massive (32-40 feet)'
  },
  {
    id: 'blue-whale-1',
    name: 'Blue Whale',
    species: 'Balaenoptera musculus',
    rarity: 'legendary',
    description: 'The largest animal ever known to have lived on Earth.',
    habitat: 'Open ocean polar waters',
    size: 'Massive (80-100 feet)'
  },
  {
    id: 'orca-1',
    name: 'Orca (Killer Whale)',
    species: 'Orcinus orca',
    rarity: 'legendary',
    description: 'The ocean\'s apex predator with complex social structures.',
    habitat: 'All oceans worldwide',
    size: 'Large (20-26 feet)'
  },
  {
    id: 'leatherback-1',
    name: 'Leatherback Turtle',
    species: 'Dermochelys coriacea',
    rarity: 'legendary',
    description: 'The largest turtle species and deepest diving reptile.',
    habitat: 'Open ocean deep waters',
    size: 'Large (6-7 feet)'
  },
  {
    id: 'coelacanth-1',
    name: 'Coelacanth',
    species: 'Latimeria chalumnae',
    rarity: 'legendary',
    description: 'A living fossil unchanged for 400 million years.',
    habitat: 'Deep rocky slopes and caves',
    size: 'Large (6 feet)'
  },
  {
    id: 'goliath-grouper-1',
    name: 'Goliath Grouper',
    species: 'Epinephelus itajara',
    rarity: 'legendary',
    description: 'The largest grouper, gentle giants that can live over 100 years.',
    habitat: 'Shallow tropical reefs',
    size: 'Large (8 feet)'
  }
];