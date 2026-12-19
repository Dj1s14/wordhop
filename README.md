# Wordhop

[Play Wordhop](https://dj1s14.github.io/wordhop/)

Change one letter at a time to reach the goal. One four-move solution is COLD → CORD → CARD → WARD → WARM. Type each whole word and press Enter. Use Hint to fill in a move, then Enter to accept it.

## Choose a mode

- Classic has 2,000 puzzles. Beginner through Master use 3 to 8 letters, with 250, 500, 500, 400, 250 and 100 puzzles respectively. Difficulty follows word length. Some short words take many moves.
- Daily uses a shared puzzle for each local calendar date. Complete it on consecutive days to build a streak.
- Unlimited generates more ladders from the dictionary. Pairs may repeat. Use the right arrow to skip a puzzle.

Open the home menu to select a difficulty, turn on sound, or choose a frog. Three extra frogs unlock after 1, 10 and 50 wins. Achievements include all modes. Scores, daily completion and current ladders are saved locally in this browser on this site. Clearing site data clears progress. Some uncommon words are accepted and some valid English words are missing.

## Development

Open index.html with the other files in this directory. No build step or account is needed. GitHub Pages serves the root of main. Keep credits.txt with the SCOWL dictionary in words.js and additional vocabulary in puzzles.js.

Keep the first 200 pairs in game.js and append future pairs to the expansion in puzzles.js. Positions identify saved games. If an old path includes a removed word, its board resets and its best score stays saved.

Run `node test.cjs` with Node 18 or newer for the simulated browser tests. Use `VERBOSE=1 node test.cjs` to print solution paths. Update the count assertions when expanding the collection.
