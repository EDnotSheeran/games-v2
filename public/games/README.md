# Standalone Game Modules

Place each game in its own folder: `public/games/<game-id>/`.

Each module should:

- Provide an `index.html` entry point.
- Keep scripts, styles, and media assets inside its own folder.
- Work when opened directly in a browser.
- Scale to the available player viewport.
- Support keyboard and gamepad input where appropriate.
- Avoid dependencies on the dashboard's React runtime.
- Include a clear pause/resume behavior when practical.

The shared game player must expose a fullscreen control for every game. For iframe-based playback, use the Fullscreen API on the iframe or its containing player and include the appropriate fullscreen permission on the iframe.

Optional parent communication may use `window.postMessage`. Validate message origins and document message names in the game folder README.

Keep all player-facing text and documentation in English.