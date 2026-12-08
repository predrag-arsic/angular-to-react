/* ============================================================================
 * vite.config.ts: dev-server and build configuration.
 *
 * [MEDIUM] Vite plays the part of the Angular CLI's builder.
 *   WHY: `npm run dev` serves your source files to the browser as native ES
 *   modules and compiles each file only when the browser requests it (TSX →
 *   JS via plugin-react's Oxc transform), so nothing is bundled in
 *   development. `npm run build` type-checks (tsc -b), then bundles with
 *   Rolldown into dist/. plugin-react also adds Fast Refresh: on save it swaps
 *   in the edited component and re-renders it, keeping its state.
 *   ANGULAR: the "build" and "serve" targets in angular.json. The modern
 *   Angular application builder runs esbuild and a Vite dev server too, but
 *   hides them behind the CLI; here the config is yours to edit.
 *   PITFALL: trusting the dev server to report type errors → it never does.
 *   Vite strips types file by file without checking them, so a missing prop
 *   still renders (badly) instead of failing. `ng serve` runs the full
 *   compiler; here run `npm run typecheck` or watch your editor.
 *   MASTER: Fast Refresh only works for files that export nothing but
 *   components. That's why .oxlintrc.json enables
 *   react/only-export-components.
 * ========================================================================== */
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // [MEDIUM] tailwindcss() runs Tailwind inside Vite's CSS pipeline.
  //   WHY: when Vite processes index.css, the plugin replaces
  //   `@import 'tailwindcss'` with the CSS for every utility class it found in
  //   your source files, and regenerates it when you save a file.
  //   ANGULAR: Angular CLI projects add Tailwind through a .postcssrc.json
  //   file; the builder picks it up automatically. Here the plugin is listed
  //   explicitly.
  //   MASTER: no tailwind.config.js in v4: theme changes go in CSS with
  //   @theme.
  plugins: [react(), tailwindcss()],
})
