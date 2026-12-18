# Wordhop

Open index.html with its neighboring files in place. The app runs offline. For GitHub Pages, put index.html, game.js, words.js, scene.js and credits.txt together in the published directory. No build or credentials are needed.

Change one letter at a time. Try COLD → CORD → CARD → WARD → WARM. Type each new word and press Enter. Click the puzzle number to browse 200 puzzles, narrow by length, hide solved puzzles or randomly pick from the filtered results. The arrows still follow the full numbered sequence.

Progress is local to the browser and site. Opening a different local file or moving to a new site may start a separate save. The original 24 puzzle IDs are preserved. A saved path with a removed word restarts, and previous best scores are retained. Six-letter coverage is curated and limited. Some hints use uncommon dictionary words.

## Development

Append start-goal pairs to the end of the list in game.js to preserve existing IDs. Add missing words to the extra list. Run node test.cjs with Node 18 or newer. Adjust expected counts in that test when expanding the collection. VERBOSE=1 prints the solution paths. The tests use a simulated DOM and local storage.

Keep credits.txt with the original SCOWL word list in words.js.
