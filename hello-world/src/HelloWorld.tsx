/* ============================================================================
 * HelloWorld.tsx: the page. It owns the `name` state, greets it, and binds it
 * both ways to the NameField input.
 *
 * [CRITICAL] A React component is a plain function: it takes props and returns
 *   a description of the UI. There is no class and no instance.
 *   WHY: React calls HelloWorld(props) during the render phase and gets back
 *   React elements (plain objects). It compares them with the previous result
 *   (reconciliation), then in the commit phase touches only the DOM nodes that
 *   differ. React calls the function again whenever the UI may need to change:
 *   its state or context changed, or its parent re-rendered. Here every
 *   keystroke in NameField calls setName, so React calls HelloWorld again.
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

import { useState } from 'react'
import { NameField } from './NameField.tsx'

// [HIGH] Props are the component's inputs: one object, typed by an interface
//   and destructured in the parameter list.
//   WHY: `<HelloWorld initialName="world" />` makes React call
//   HelloWorld({ initialName: 'world' }). Props are read-only (React freezes
//   the object in development). A parent changes them only by rendering again
//   with new values, so data flows one way: down the tree.
//   ANGULAR: initialName = input.required<string>() (older:
//   @Input({ required: true }) initialName!: string). An Angular input is a
//   signal on a living instance that the parent writes into; a React prop is
//   a function argument, and a new value arrives only because React calls
//   the function again.
//   PITFALL: `<HelloWorld />` without initialName → `npm run typecheck`
//   fails, but the dev server keeps running and the page crashes with
//   "Cannot read properties of undefined (reading 'trim')", because Vite
//   strips types without checking them (see vite.config.ts). Angular's
//   compiler stops `ng serve` on a missing required input; here only tsc does.
//   MASTER: the props interface is the component's public API, the same role
//   your input() and output() declarations play.
interface HelloWorldProps {
  initialName: string
}

export function HelloWorld({ initialName }: HelloWorldProps) {
  // [CRITICAL] useState gives the component memory that survives re-renders:
  //   [current value, setter]. This is the single source of truth for name.
  //   WHY: React stores the value on this component's fiber, not in the
  //   function. setName(next) doesn't change `name` in place: it queues an
  //   update and schedules a render, in which useState returns the new value.
  //   The argument is read only on the first render, so it's named initialName.
  //   ANGULAR: name = signal(this.initialName()) (or linkedSignal, which
  //   also resets when the input changes). name.set() changes the value at
  //   once and notifies readers; setName only takes effect in the next render.
  //   PITFALL: the parent later renders <HelloWorld initialName="Ana" /> →
  //   nothing changes on screen, because useState ignores its argument after
  //   the first render. Put a `key={initialName}` on <HelloWorld> to start
  //   over with fresh state, or let the parent own the state.
  //   MASTER: a setter is a request for a new render, not an assignment.
  const [name, setName] = useState(initialName)

  // PRACTICE [HIGH] Compute values from state during render; don't store them
  //   in a second useState.
  //   WHY: this line runs on every render, so `greeted` can never be out of
  //   date. A second state would need syncing (usually with useEffect), which
  //   costs an extra render and can show stale text for one frame.
  //   ANGULAR: greeted = computed(() => this.name().trim() || 'stranger').
  //   React needs no computed(): re-running the function re-derives
  //   everything.
  //   PITFALL: `const [greeted, setGreeted] = useState(...)` updated in a
  //   useEffect → an extra render per keystroke, and a lint warning from
  //   react(set-state-in-effect).
  //   MASTER: state holds the minimum; everything else is derived.
  const greeted = name.trim() || 'stranger'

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
          Hello, {greeted}!
        </h1>

        {/* [CRITICAL] The binding, both directions: value={name} sends state
              down to the input, onChange={setName} sends typing back up.
              WHY: one keystroke runs this loop: the input fires onChange →
              NameField calls setName('Ana') → React re-renders HelloWorld →
              name is 'Ana' → it passes value="Ana" down → React writes it
              into the input. Passing the setter itself works because it
              already has the (value: string) => void shape NameField asks
              for, and React keeps the same setter function on every render.
              ANGULAR: <app-name-field [(value)]="name" /> with a model()
              input, or [(ngModel)]="name" on a plain input. In React both
              halves are spelled out: the [value] half and the (valueChange)
              half.
              PITFALL: `value={initialName}` instead of `value={name}` →
              typing does nothing: onChange updates state, but the input
              always receives the prop, which never changes.
              MASTER: when a value "won't update", trace this loop: which
              state, which setter, which prop carries it back down. */}
        <NameField label="Your name" value={name} onChange={setName} />

        {/* [HIGH] Reset proves the state → view direction: the click only
              changes state, and the input follows on the next render.
              WHY: React stores the arrow function and calls it on click. It
              sets state; nothing touches the input element directly.
              ANGULAR: (click)="name.set(initialName())". With ngModel the
              input updates the same way, from the model.
              PITFALL: `onClick={setName(initialName)}` (no arrow) → the call
              runs during render, sets state during render, and React stops
              with "Too many re-renders".
              MASTER: you change the data; React changes the DOM. */}
        <button
          type="button"
          onClick={() => setName(initialName)}
          className="mt-3 w-full rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-sky-700 focus-visible:ring-2 focus-visible:ring-sky-500/50 focus-visible:outline-none"
        >
          Reset to “{initialName}”
        </button>

        <aside
          aria-label="How the binding works"
          className="mt-8 rounded-xl bg-slate-50 p-4 text-left text-sm text-slate-600 ring-1 ring-slate-900/5 dark:bg-slate-800/60 dark:text-slate-300 dark:ring-white/10"
        >
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            State in HelloWorld:{' '}
            <code className="font-mono text-sky-700 dark:text-sky-300">
              name = {JSON.stringify(name)}
            </code>
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>
              You type: NameField’s <code>onChange</code> calls{' '}
              <code>setName</code> (view → state).
            </li>
            <li>React calls HelloWorld again with the new name.</li>
            <li>
              <code>value={'{name}'}</code> writes it back into the input and
              the heading (state → view).
            </li>
          </ol>
        </aside>
      </section>
    </main>
  )
}
