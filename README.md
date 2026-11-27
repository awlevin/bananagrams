# Bananagrams vs Claude

A real-time game of Bananagrams against a computer opponent. Pure static site: one `index.html` plus two word lists.

- **Play:** tap a square, then tap tiles in your hand (or type on a keyboard). Peel when your hand is empty; the first clean grid after the bunch runs dry calls Bananas.
- **Fit a word:** type a word and see every spot it can cross your grid.
- **Move:** select a group of tiles and slide it.
- **Opponent:** an anagram/crossword solver that plays at one of three paces.

Word lists derive from [SCOWL](http://wordlist.aspell.net/) via the `wordlist-english` npm package (`words.txt` validates, `common.txt` is what the opponent plays from).

Run locally with any static server, e.g. `npx serve .`
