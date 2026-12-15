# Grounded 2 Armor Set and Slot Finder

A static, filterable table of every Grounded 2 armor piece: archetype, slot, defense, resistance, piece effect, set, and set bonus. Includes a set view that groups pieces by set with total defense.

## Files

- `index.html` - the page
- `data.js` - armor data (103 pieces)
- `logic.js` - filter/sort/grouping logic, shared between the page and the tests
- `test.js` - known-answer tests (`node test.js`)

## Source

Data copied from https://bloxodes.com/wiki/grounded-2/armor (fetched 2026-12-15), pages 1 and 2 (103 of 103 items per the page's own counter). Single source; verify in game before relying on specific numbers.

## Run locally

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Test

```
node test.js
```

This is an unofficial fan tool. Not affiliated with the game's publisher.
