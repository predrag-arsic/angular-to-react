/* ============================================================================
 * Greeting.tsx: a presentational ("dumb") component. It shows the heading
 * "Hello, <name>!" for the name it's given, and does nothing else.
 *
 * [HIGH] A presentational component is a pure function of its props: no
 *   state, no data fetching, no idea where the name comes from.
 *   WHY: everything it needs arrives as props, so the same props always
 *   draw the same heading. That makes it reusable (any parent can greet
 *   anyone), easy to test (render it with a prop, check the text) and cheap
 *   to change: the smart parent (HelloWorld) can move the name into a form,
 *   a URL or a server response, and Greeting never notices.
 *   ANGULAR: the classic container/presentational split: a dumb component
 *   with only input()s and output()s, often with
 *   ChangeDetectionStrategy.OnPush. React has no OnPush switch; a function
 *   that only reads props already behaves that way, and React.memo() adds
 *   the "skip if props are equal" part when profiling says you need it.
 *   PITFALL: giving Greeting its own `const [name] = useState('world')` "to
 *   be safe" → two sources of truth: typing changes HelloWorld's state and
 *   the input, but the heading keeps saying "Hello, world!", because it
 *   reads its own copy that nothing updates.
 *   MASTER: since hooks, the split is a guideline, not a law (its author,
 *   Dan Abramov, said so in 2019). Use it where it pays off: keep components
 *   that draw things free of state, and keep state in as few components as
 *   possible.
 * ========================================================================== */

interface GreetingProps {
  name: string
}

export function Greeting({ name }: GreetingProps) {
  return (
    // [HIGH] {name} inserts the value as a text node; it is never parsed as
    //   HTML.
    //   WHY: React writes strings and numbers in children as text (like
    //   textContent), so a name of `<img src=x onerror=alert(1)>` appears as
    //   literal characters. Rendering is XSS-safe by default.
    //   ANGULAR: same safety as {{ name }}. The difference is the escape
    //   hatch: Angular's [innerHTML] runs DomSanitizer, React's
    //   dangerouslySetInnerHTML hands the string to innerHTML untouched.
    //   PITFALL: `<h1 dangerouslySetInnerHTML={{ __html: name }} />` to allow
    //   bold text → any markup in name is injected as is, including
    //   event-handler attributes that run script (XSS).
    //   MASTER: if you truly must render HTML, sanitize it first (DOMPurify),
    //   and keep that code in one reviewed place.
    <h1 className="bg-linear-to-r from-sky-600 to-indigo-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent dark:from-sky-400 dark:to-indigo-400">
      Hello, {name}!
    </h1>
  )
}
