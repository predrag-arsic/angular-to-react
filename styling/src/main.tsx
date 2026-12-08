/* ============================================================================
 * main.tsx: the entry point. It loads the global styles and renders App.
 * How createRoot, StrictMode and JSX components work is explained in
 * hello-world/src/main.tsx; this file only adds what's new about styles.
 *
 * [MEDIUM] In a Vite app, stylesheets are modules in the import graph.
 *   WHY: `import './index.scss'` is not a JS value. Vite sees the extension,
 *   compiles the file with Sass, and makes the import inject the CSS. Every
 *   component that imports its own *.module.scss adds its CSS the same way, so
 *   the page only gets the CSS of components that are actually imported, and
 *   a lazily loaded component brings its CSS with its chunk.
 *   ANGULAR: component styles are part of the component's metadata, and the
 *   compiler bundles them with the component; global styles come from
 *   angular.json. In React + Vite both kinds are plain imports.
 *   MASTER: import order is cascade order (see the PITFALL below).
 * ========================================================================== */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// PRACTICE [MEDIUM] Import global styles before any component.
//   WHY: Vite injects (and bundles) CSS in the order the imports run. Imports
//   run top to bottom, depth-first, so this line puts the global rules first
//   and App's module CSS after it. When two rules have the same specificity,
//   the later one wins.
//   ANGULAR: the CLI always emits global styles.css as its own file, linked
//   before the component styles, so the order is never your concern there.
//   PITFALL: moving this import below `import { App } ...` → App.module.scss
//   now comes first, and any global rule with the same specificity as a
//   module class silently overrides the component, because it's later in
//   the cascade.
//   MASTER: when "my style works in dev but not after build" happens, check
//   CSS order first.
import './index.scss'
import { App } from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
