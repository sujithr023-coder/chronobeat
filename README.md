# Chronobeat: Crystal Relay

A modular, playable 2D HTML5 Canvas adventure built with vanilla JavaScript ES modules. No build step or package installation is required.

## Open in Antigravity IDE
1. Download and extract `Chronobeat_Amphitheater.zip`.
2. In Antigravity, choose **Open Folder** and select the extracted `Chronobeat_Amphitheater` folder.
3. Open `index.html`. For reliable ES-module loading, run a local static server (for example, Antigravity's Live Server extension) and open the local preview URL.
4. Click the game or press Enter to start.

## Controls
- **A / left click / left-hand touch button:** strike left relay.
- **L / right click / right-hand touch button:** strike right relay.
- **Arrow keys / A and D:** adjust the balance beam in Stage 2. (A also strikes the left relay; use arrow keys for the clearest balance control.)
- **R / Restart:** reset the current run.
- Sound can be toggled in the header.

## Project structure
- `index.html` — page shell and canvas
- `css/styles.css` — responsive layout and theme
- `js/config.js` — dimensions, beat timing, stage configuration
- `js/state.js` — initial game state
- `js/input.js` — keyboard, pointer, and touch controls
- `js/audio.js` — synthesized sound effects
- `js/levels.js` — level data access
- `js/renderer.js` — Canvas drawing and HUD
- `js/game.js` — gameplay rules, timing, scoring, balance, win/lose
- `js/main.js` — app bootstrap and animation loop
- `20_PHASES.md` — implementation plan/checklist

## Notes
This project intentionally avoids invasive anti-debugging tricks, debugger traps, or browser lockouts. Those techniques make a student project harder to inspect and maintain and do not provide meaningful security for client-side JavaScript. Keep source readable; if you publish it, use normal repository permissions and avoid putting secrets in browser code.
