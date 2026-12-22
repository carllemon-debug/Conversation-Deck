# The Conversation Deck

A conversation card game for couples, played in the browser.

- `index.html`: the page, its styles, most of the questions and the main game code
- `extra.js`: newer categories with follow-ups, game codes, dialogs and the full list
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: offline play and the home screen icon

## Run it

Open `index.html` in a browser, keeping `extra.js` in the same folder. There is no build step.

## What works where

Saved progress and private rooms use Claude's artifact storage, so they work only in the version hosted on claude.ai. Anywhere else, the deck still deals cards, filters, follow-ups and game codes, but nothing is saved after the page closes.

A game code sets the order of the cards so several phones deal the same deck. It is not a password. **Invite Players** shows a QR code and a link that open the same game at the current card.

## Offline play

On the hosted site, the first visit saves the deck to the device. After that it opens with no connection. Changes pushed to `main` reach each device the next time it opens the site online. If you add a file, list it in `FILES` in `sw.js`.
