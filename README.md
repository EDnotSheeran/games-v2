# Games V2

A polished, controller-friendly arcade portfolio built with Next.js, TypeScript, and CSS. Each game lives in its own independent module and can be launched in a dedicated player with fullscreen support.

## Product direction

- Console-inspired dashboard with responsive layouts.
- Light and dark themes, with a persistent user preference.
- Search, categories, favorites, and recently played games.
- Independent game modules with a consistent player contract.
- Fullscreen controls for every game.
- GitHub profile attribution for [@EDnotSheeran](https://github.com/EDnotSheeran).
- English-language interface, documentation, and source comments.

## Tech stack

- Next.js App Router
- TypeScript
- CSS Modules and CSS variables
- Local storage for local preferences and library state

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
app/                 Next.js routes and global styles
components/          Shared dashboard and player components
lib/                 Game catalog, storage, and theme helpers
public/games/        Standalone game modules
public/images/       Covers and artwork
```

## Adding a game

Create a new folder under `public/games/<game-id>/` and include an `index.html` entry point. Keep game assets inside that folder and avoid depending on the dashboard runtime. Register the game in `lib/games.ts` with its metadata and relative entry path. Every game is launched in the shared player, which provides a fullscreen action.

## License

No license has been selected yet.
