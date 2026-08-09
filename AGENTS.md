# AGENTS.md

Vue 3 + Vite SPA scaffold. Minimal, no test/lint/typecheck tooling is configured — do not run commands like `npm test` or `eslint`; there is nothing to run.

## Commands (use bun, not npm/yarn/pnpm)

- `bun install`
- `bun dev` — Vite dev server with hot reload
- `bun run build` — production build to `dist/`

## Structure

- Entry: `src/main.js` mounts `src/App.vue` onto `#app` (index.html).
- All app code lives in `src/`; new components/pages go there.
- `@` aliases to `./src` (configured in both `vite.config.js` and `jsconfig.json`). Use `@/...` imports.
- `public/` holds static assets served at `/`.
- Content lives in `src/sections/` (22 SFCs, one per handbook section) rendered by `App.vue` via a `useHandbook.js` composable (`activeSection` + `v-show`); no router.
- Style: single-file components using `<script setup>`. No comments unless asked.
- Tailwind v4 via `@tailwindcss/vite`; global utilities + class-based dark-mode CSS live in `src/assets/main.css` (imported by `main.js`).
- Theme/sidebar state lives in module-level composables (`src/composables/useTheme.js`, `useHandbook.js`) — shared reactive singletons, not instance-local.
- Reusable markup components: `CodeBlock` (props `title`/`filename`/`badge`/`badgeClass`/`headerClass`), `InfoBox` (`tone`), `DoDontBox` (`type`), plus `layout/AppHeader|AppSidebar|AppFooter`.
- PHP/code samples inside `<pre>` are copied verbatim from the source handbook — HTML entities (`&lt;`, `-&gt;`, `=&gt;`) decode fine, don't "fix" them.

## Tooling

- Node >= 22.18 or >= 24.12 required (`engines` in package.json).
- VS Code should use Volar (Vue Official); extension recommended by `.vscode/extensions.json`.
- `dist/` and `node_modules/` are gitignored.