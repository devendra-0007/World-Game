export const WORDS = [
  'apple', 'brave', 'crane', 'dream', 'eagle', 'flame', 'grape', 'house',
  'ivory', 'jolly', 'knife', 'lemon', 'mango', 'night', 'ocean', 'plant',
  'queen', 'river', 'stone', 'tiger', 'unity', 'voice', 'water', 'xenon',
  'young', 'zebra', 'bread', 'chair', 'dance', 'earth', 'fresh', 'globe',
  'heart', 'light', 'music', 'novel', 'pizza', 'robot', 'smile', 'train',
];

export function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * WORDS.length);
  return WORDS[randomIndex];
}
