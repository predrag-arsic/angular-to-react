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
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// [MEDIUM] SCSS needs no line here: Vite compiles .scss files out of the box,
//   as long as a Sass compiler is installed (sass-embedded, see
//   !package.json.md).
//   WHY: Vite's CSS pipeline picks the preprocessor by file extension. For
//   .scss it loads the sass-embedded package from node_modules, compiles the
//   file, then runs the result through the same steps as plain CSS
//   (CSS modules for *.module.scss, PostCSS, bundling).
//   ANGULAR: the Angular CLI ships Sass inside @angular/build, so a .scss
//   styleUrl works with no install. Here the compiler is your dependency, so
//   you choose and upgrade its version.
//   PITFALL: renaming a file to .scss in a project with no Sass installed
//   (hello-world, for example) → the dev server and the build fail on that
//   import: 'Preprocessor dependency "sass-embedded" not found. Did you
//   install it?', because Vite lists Sass only as an optional peer
//   dependency and never installs it for you.
//   MASTER: options like css.preprocessorOptions.scss (shared settings) and
//   css.modules.localsConvention (camelCase class names) go in here when
//   you need them; until then, the defaults are fine.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
