import { QuizQuestion, IdentificationChallenge } from "./types";

export const quizQuestions: QuizQuestion[] = [
  // Easy Questions (10 points)
  {
    id: 'q1',
    question: 'What is the largest fish in the ocean?',
    options: ['Great White Shark', 'Whale Shark', 'Blue Whale', 'Manta Ray'],
    correctAnswer: 1,
    explanation: 'The Whale Shark is the largest fish in the ocean, growing up to 40 feet long!',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 'q2',
    question: 'Which sea turtle is the largest species?',
    options: ['Green Sea Turtle', 'Loggerhead Turtle', 'Leatherback Turtle', 'Hawksbill Turtle'],
    correctAnswer: 2,
    explanation: 'Leatherback Turtles are the largest turtle species and can dive deeper than 4,000 feet!',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 'q3',
    question: 'What do clownfish use sea anemones for?',
    options: ['Food', 'Protection', 'Reproduction', 'Navigation'],
    correctAnswer: 1,
    explanation: 'Clownfish have a symbiotic relationship with sea anemones, using them for protection from predators.',
    difficulty: 'easy',
    points: 10
  },
  {
    id: 'q4',
    question: 'Which whale is known as the "killer whale"?',
    options: ['Blue Whale', 'Humpback Whale', 'Orca', 'Sperm Whale'],
    correctAnswer: 2,
    explanation: 'Orcas are known as killer whales and are actually the largest members of the dolphin family!',
    difficulty: 'easy',
    points: 10
  },

  // Medium Questions (20 points)
  {
    id: 'q5',
    question: 'How fast can a Great White Shark swim?',
    options: ['15 mph', '25 mph', '35 mph', '45 mph'],
    correctAnswer: 2,
    explanation: 'Great White Sharks can reach speeds of up to 35 mph in short bursts when hunting.',
    difficulty: 'medium',
    points: 20
  },
  {
    id: 'q6',
    question: 'What makes the Mandarin Dragonet unique among fish?',
    options: ['It can fly', 'It produces its own blue pigment', 'It lives in freshwater', 'It has no bones'],
    correctAnswer: 1,
    explanation: 'Mandarin Dragonets are one of the few vertebrates that can produce their own blue pigment!',
    difficulty: 'medium',
    points: 20
  },
  {
    id: 'q7',
    question: 'How long can Green Sea Turtles hold their breath?',
    options: ['30 minutes', '2 hours', '5 hours', '8 hours'],
    correctAnswer: 2,
    explanation: 'Green Sea Turtles can hold their breath for up to 5 hours underwater!',
    difficulty: 'medium',
    points: 20
  },
  {
    id: 'q8',
    question: 'What is unique about the Hammerhead Shark\'s head shape?',
    options: ['Better swimming', '360-degree vision', 'Stronger bite', 'Faster speed'],
    correctAnswer: 1,
    explanation: 'The hammer-shaped head gives Hammerhead Sharks 360-degree vision and enhanced electroreception!',
    difficulty: 'medium',
    points: 20
  },

  // Hard Questions (30 points)
  {
    id: 'q9',
    question: 'How long was the Coelacanth thought to be extinct before being rediscovered?',
    options: ['10 million years', '66 million years', '100 million years', '200 million years'],
    correctAnswer: 1,
    explanation: 'Coelacanths were thought to be extinct for 66 million years until one was caught off South Africa in 1938!',
    difficulty: 'hard',
    points: 30
  },
  {
    id: 'q10',
    question: 'What percentage of ocean habitat does your purchase help protect?',
    options: ['25%', '50%', '75%', '100%'],
    correctAnswer: 1,
    explanation: '50% of all proceeds from AquaVerse go directly to marine conservation efforts!',
    difficulty: 'hard',
    points: 30
  },
  {
    id: 'q11',
    question: 'How deep can Leatherback Turtles dive?',
    options: ['1,000 feet', '2,000 feet', '3,000 feet', '4,000+ feet'],
    correctAnswer: 3,
    explanation: 'Leatherback Turtles can dive deeper than 4,000 feet, making them the deepest diving reptiles!',
    difficulty: 'hard',
    points: 30
  },
  {
    id: 'q12',
    question: 'What sound level can Goliath Groupers produce to stun prey?',
    options: ['80 decibels', '100 decibels', '120 decibels', '140 decibels'],
    correctAnswer: 2,
    explanation: 'Goliath Groupers can produce sounds up to 120 decibels - loud enough to stun their prey!',
    difficulty: 'hard',
    points: 30
  }
];

export const identificationChallenges: IdentificationChallenge[] = [
  {
    id: 'id1',
    fishId: 'great-white-shark',
    fishImage: '/Great_White_Shark.png',
    options: ['Great White Shark', 'Tiger Shark', 'Bull Shark', 'Hammerhead Shark'],
    correctAnswer: 0,
    points: 15
  },
  {
    id: 'id2',
    fishId: 'clownfish',
    fishImage: "/Clownfish.png",
    options: ['Angelfish', 'Clownfish', 'Parrotfish', 'Butterflyfish'],
    correctAnswer: 1,
    points: 10
  },
  {
    id: 'id3',
    fishId: 'whale-shark',
    fishImage: 'Whale_Shark.png',
    options: ['Great White Shark', 'Whale Shark', 'Basking Shark', 'Tiger Shark'],
    correctAnswer: 1,
    points: 20
  },
  {
    id: 'id4',
    fishId: 'mahi-mahi',
    fishImage: 'mahi-mahi.png',
    options: ['Tuna', 'Mahi-Mahi', 'Marlin', 'Swordfish'],
    correctAnswer: 1,
    points: 15
  },
  {
    id: 'id5',
    fishId: 'green-sea-turtle',
    fishImage: 'Green_Sea_Turtle.png',
    options: ['Loggerhead Turtle', 'Green Sea Turtle', 'Hawksbill Turtle', 'Leatherback Turtle'],
    correctAnswer: 1,
    points: 15
  }
];