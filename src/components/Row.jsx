import Tile from './Tile';

export default function Row({ guess, currentGuess }) {
  // 1) Submitted guess: show colours
  if (guess) {
    return (
      <div className="row">
        {guess.map((t, i) => (
          <Tile key={i} letter={t.letter} status={t.status} />
        ))}
      </div>
    );
  }

  // 2) Row being typed: letters, no colours
  if (currentGuess !== null && currentGuess !== undefined) {
    const letters = currentGuess.split('');
    return (
      <div className="row">
        {Array.from({ length: 5 }).map((_, i) => (
          <Tile key={i} letter={letters[i] || ''} status={letters[i] ? 'filled' : ''} />
        ))}
      </div>
    );
  }

  // 3) Future empty row
  return (
    <div className="row">
      {Array.from({ length: 5 }).map((_, i) => (
        <Tile key={i} letter="" />
      ))}
    </div>
  );
}
