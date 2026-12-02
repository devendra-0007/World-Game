// Returns [{ letter, status }] where status is 'correct' | 'present' | 'absent'
export function checkGuess(guess, answer) {
  const guessLetters = guess.split('');
  const answerLetters = answer.split('');

  const result = guessLetters.map((letter) => ({ letter, status: 'absent' }));

  // Count each letter in the answer, e.g. "apple" -> { a:1, p:2, l:1, e:1 }
  const letterCounts = {};
  for (const letter of answerLetters) {
    letterCounts[letter] = (letterCounts[letter] || 0) + 1;
  }

  // Pass 1 - greens claim letters first
  for (let i = 0; i < guessLetters.length; i++) {
    if (guessLetters[i] === answerLetters[i]) {
      result[i].status = 'correct';
      letterCounts[guessLetters[i]]--;
    }
  }

  // Pass 2 - yellows use whatever is left
  for (let i = 0; i < guessLetters.length; i++) {
    if (result[i].status === 'correct') continue;
    const letter = guessLetters[i];
    if (letterCounts[letter] > 0) {
      result[i].status = 'present';
      letterCounts[letter]--;
    }
  }

  return result;
}
