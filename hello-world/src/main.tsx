/* ============================================================================
 * main.tsx: the entry point. It starts React and renders the app into the
 * page.
 *
 * [HIGH] createRoot(container).render(element) is React's whole bootstrap.
 *   WHY: index.html loads this file as a module script. createRoot takes over
 *   the #root element: React owns everything inside it from now on, and it
 *   listens for events on this one element (event delegation) instead of on
 *   each button. render() schedules the first render: React calls the
 *   component functions, builds their DOM nodes off-screen and inserts them
 *   into #root in a single commit.
 *   ANGULAR: bootstrapApplication(AppComponent, appConfig) in main.ts. Angular
 *   finds <app-root> through the component's selector and builds the root
 *   injector from appConfig's providers. React has no selector, no injector
 *   and no app config: you hand it a DOM node and an element. Routing and
 *   app-wide state come later as components that wrap other components.
 *   PITFALL: renaming the id here or in index.html so they no longer match →
 *   blank page and "Target container is not a DOM element." in the console,
 *   because getElementById returns null and the `!` only silences
 *   TypeScript; it checks nothing at runtime.
 *   MASTER: React owns the inside of #root. Editing that DOM by hand
 *   (innerHTML, jQuery) fights React's next commit; change state instead.
 * ========================================================================== */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelloWorld } from './HelloWorld.tsx'
// [LOW] A CSS file imported for its side effect: global styles for the page.
//   WHY: Vite injects it as a <style> tag in development and emits a linked
//   .css file in the production build.
//   ANGULAR: the "styles" array in angular.json (src/styles.css).
//   MASTER: keep it to Tailwind's import, resets and page-wide variables;
//   component styles are Tailwind classes in each component's JSX.
import './index.css'

createRoot(document.getElementById('root')!).render(
  // [MEDIUM] StrictMode is a development-only checker for impure components.
  //   WHY: in development React calls every component function twice per
  //   render, and on mount runs each effect's setup → cleanup → setup. Code
  //   that is pure and cleans up after itself behaves the same; code that
  //   isn't shows double logs or double requests. Production skips all this.
  //   ANGULAR: closest is dev mode's second change-detection pass
  //   (checkNoChanges, which throws ExpressionChangedAfterItHasBeenChecked).
  //   Angular verifies that bindings are stable; React verifies that renders
  //   are pure and that effects clean up.
  //   PITFALL: deleting <StrictMode> because "my effect runs twice" → the
  //   missing cleanup it exposed stays, and returns later as a leaked
  //   subscription or a duplicate request.
  //   MASTER: double calls in development are a feature. Fix the code, keep
  //   the mode.
  <StrictMode>
    {/* [HIGH] <HelloWorld initialName="world" /> renders the component, and the
          capital H is what makes it a component.
          WHY: JSX compiles <HelloWorld /> to jsx(HelloWorld, { initialName: 'world' }),
          a reference to the imported function, which React then calls. A
          lowercase tag like <main> compiles to the string 'main', a DOM
          element. So the import above is the entire dependency declaration.
          ANGULAR: <app-hello-world initialName="world" /> plus
          imports: [HelloWorldComponent], because a template names a component
          by its selector string and the compiler has to resolve it. Angular's
          lowercase kebab-case selectors are exactly what breaks here.
          PITFALL: a lowercase name (`function helloWorld`, `<helloWorld />`) →
          blank page: React creates an empty, unknown <helloworld> DOM element
          instead of calling your function, and only logs console errors
          ("The tag <helloWorld> is unrecognized in this browser").
          MASTER: in JSX, case is meaning: Uppercase = component,
          lowercase = HTML tag. */}
    <HelloWorld initialName="world" />
  </StrictMode>,
)
