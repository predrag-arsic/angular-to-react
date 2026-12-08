/* ============================================================================
 * HelloWorld.tsx: the app's only component. It greets whoever `name` says.
 *
 * [CRITICAL] A React component is a plain function: it takes props and returns
 *   a description of the UI. There is no class and no instance.
 *   WHY: React calls HelloWorld(props) during the render phase and gets back
 *   React elements (plain objects). It compares them with the previous result
 *   (reconciliation), then in the commit phase touches only the DOM nodes that
 *   differ. React calls the function again whenever the UI may need to change:
 *   its state or context changed, or its parent re-rendered. This component
 *   has no state, so after the first render nothing calls it again.
 *   ANGULAR: @Component({ selector, templateUrl, styleUrl }) export class
 *   HelloWorldComponent. Angular creates one instance, keeps it alive, and
 *   change detection re-checks its template bindings. React keeps nothing of
 *   yours alive between calls: each render is a fresh call to the function,
 *   and whatever it returns is the new truth.
 *   PITFALL: treating the function body like a constructor or ngOnInit, e.g.
 *   `fetch('/api/user')` at the top → a request on every render (two per
 *   render in development, see StrictMode in main.tsx), because the whole
 *   body runs on every call. Side effects go in event handlers or useEffect.
 *   MASTER: UI = f(props, state). A render must be pure: same input, same
 *   JSX, no side effects. Most React rules follow from that one sentence.
 *
 * [HIGH] JSX is JavaScript, not a template language.
 *   WHY: the build ("jsx": "react-jsx" in tsconfig.app.json, compiled by Oxc
 *   through @vitejs/plugin-react) turns `<h1>Hello, {name}!</h1>` into
 *   `jsx('h1', { children: ['Hello, ', name, '!'] })`. That call returns a
 *   plain object and creates no DOM. Curly braces hold any JS expression, so
 *   conditions and loops are plain JS (`? :`, `&&`, `.map`), not new syntax.
 *   ANGULAR: a template is its own language (`{{ }}`, `@if`, `@for`, pipes)
 *   that the Angular compiler turns into instructions which create and update
 *   DOM nodes directly. React never compiles markup into DOM operations; it
 *   diffs element objects at runtime instead.
 *   PITFALL: writing `// note` between two JSX tags → the text "// note"
 *   shows up on the page, because inside JSX children everything outside
 *   curly braces is text. Put a block comment inside braces, as below.
 *   MASTER: once JSX reads as nested function calls, "why can't I write an
 *   if statement in JSX?" answers itself: only expressions fit in a call.
 *
 * [LOW] This one file replaces Angular's class + template + styles.
 *   WHY: the markup is the function's return value, styles are Tailwind
 *   classes written right on the elements, and nothing registers the
 *   component: whoever needs it imports the function (see main.tsx).
 *   ANGULAR: hello-world.component.ts + .html + .css, a selector, and an
 *   `imports: [HelloWorldComponent]` entry in every parent that uses it.
 *   MASTER: one component per file, PascalCase name, named export: imports
 *   stay greppable and Fast Refresh keeps working (see vite.config.ts).
 *
 * PRACTICE [MEDIUM] Style with Tailwind utility classes instead of a
 *   stylesheet per component.
 *   WHY: each class does one thing (`p-10` = padding 2.5rem, `rounded-2xl`,
 *   `dark:bg-slate-900`), and Tailwind generates CSS only for the classes
 *   your files use (see index.css). There is nothing to scope: the styles
 *   live on the element, so they can't leak into other components. React has
 *   no styling system of its own; this is the most widely used choice.
 *   ANGULAR: the same classes work in an Angular template. The difference is
 *   what they replace: Angular gives you scoped component CSS for free, so
 *   Tailwind is optional there; in React it also solves scoping.
 *   PITFALL: two conflicting utilities, e.g. `p-10 p-4` → which one wins
 *   depends on their order in Tailwind's generated CSS, not in your string.
 *   When classes are combined from props, use a merge helper (Startline's
 *   `cn()`, built on tailwind-merge) so the last one wins.
 *   MASTER: Startline and most new React apps use Tailwind; learn its
 *   class names once and they work in any framework.
 * ========================================================================== */

// [HIGH] Props are the component's inputs: one object, typed by an interface
//   and destructured in the parameter list.
//   WHY: `<HelloWorld name="world" />` makes React call
//   HelloWorld({ name: 'world' }). Props are read-only (React freezes the
//   object in development). A parent changes them only by rendering again
//   with new values, so data flows one way: down the tree.
//   ANGULAR: name = input.required<string>() (older: @Input({ required: true })
//   name!: string). An Angular input is a signal on a living instance that the
//   parent writes into; a React prop is a function argument, and a new value
//   arrives only because React calls the function again.
//   PITFALL: `<HelloWorld />` without name → `npm run typecheck` fails, but
//   the dev server keeps running and the page shows "Hello, !", because Vite
//   strips types without checking them (see vite.config.ts). Angular's
//   compiler stops `ng serve` on a missing required input; here only tsc does.
//   MASTER: the props interface is the component's public API, the same role
//   your input() and output() declarations play.
interface HelloWorldProps {
  name: string
}

export function HelloWorld({ name }: HelloWorldProps) {
  return (
    // [HIGH] className, not class: JSX props use DOM property names.
    //   WHY: JSX compiles to a JS object, and `class` and `for` are reserved
    //   words in JavaScript, so React uses the DOM API names (`el.className`,
    //   `label.htmlFor`) and writes the real attribute when it commits.
    //   ANGULAR: class="card" works because templates are HTML; a dynamic
    //   [class.active]="isActive" becomes a className string built in plain JS.
    //   PITFALL: `class="p-6"` → TypeScript error "Property 'class'
    //   does not exist ... Did you mean 'className'?" and a console error
    //   "Invalid DOM property `class`". React still applies it, so the page
    //   looks fine and only the type check and the console tell you.
    //   MASTER: JSX looks like HTML but speaks the DOM API.
    <main className="grid min-h-screen place-items-center bg-linear-to-br from-sky-50 via-white to-indigo-100 p-6 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <section className="w-full max-w-md rounded-2xl bg-white/80 p-10 text-center shadow-xl ring-1 shadow-sky-900/10 ring-slate-900/5 backdrop-blur dark:bg-slate-900/80 dark:ring-white/10">
        <p className="mb-3 inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700 uppercase dark:bg-sky-900/50 dark:text-sky-300">
          React + Tailwind
        </p>
        {/* [HIGH] {name} inserts the value as a text node; it is never parsed
              as HTML.
              WHY: React writes strings and numbers in children as text (like
              textContent), so a name of `<img src=x onerror=alert(1)>` appears
              as literal characters. Rendering is XSS-safe by default.
              ANGULAR: same safety as {{ name }}. The difference is the escape
              hatch: Angular's [innerHTML] runs DomSanitizer, React's
              dangerouslySetInnerHTML hands the string to innerHTML untouched.
              PITFALL: `<h1 dangerouslySetInnerHTML={{ __html: name }} />` to
              allow bold text → any markup in name is injected as is, including
              event-handler attributes that run script (XSS).
              MASTER: if you truly must render HTML, sanitize it first
              (DOMPurify), and keep that code in one reviewed place. */}
        <h1 className="bg-linear-to-r from-sky-600 to-indigo-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent dark:from-sky-400 dark:to-indigo-400">
          Hello, {name}!
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-300">
          Edit{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100">
            src/HelloWorld.tsx
          </code>{' '}
          and save: the page updates without a reload.
        </p>
      </section>
    </main>
  )
}
