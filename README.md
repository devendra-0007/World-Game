# Wordle React

## Run it
    npm install
    npm run dev
Then open the URL it prints (usually http://localhost:5173).

## Structure: Data -> Logic -> State -> UI
- src/data/words.js        word list + random pick
- src/utils/checkGuess.js  green/yellow/grey algorithm
- src/hooks/useWordle.js   game state + rules
- src/components/          Tile, Row, Board, Keyboard
- src/App.jsx              ties it together
# World-Game
