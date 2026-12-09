/* ============================================================================
 * NameField.tsx: a labelled text input. It shows the value it's given and
 * reports every keystroke to its parent. It stores nothing itself.
 *
 * [CRITICAL] React has no two-way binding. "Both ways" is two one-way
 *   bindings that you write yourself: a value goes down, a change goes up.
 *   WHY: `value={value}` makes React write the prop into the DOM input on
 *   every commit (state → view). `onChange` reports what the user typed
 *   (view → state). Nothing else connects them: the input shows the new text
 *   only because the parent's setter scheduled a re-render, the parent passed
 *   the new string down again, and React wrote it into the input. React
 *   chose this so every change goes through one place you can see and
 *   intercept (validate, transform, reject) instead of being written behind
 *   your back.
 *   ANGULAR: [(ngModel)]="name" is sugar for
 *   [ngModel]="name" (ngModelChange)="name = $event", and a signal-based
 *   component writes it as value = model<string>() and the parent as
 *   <app-name-field [(value)]="name" />. Same two directions, but Angular's
 *   compiler writes the event half for you. In React, the props `value` +
 *   `onChange` ARE the model(): this component is the React twin of
 *   `value = model.required<string>()`.
 *   PITFALL: passing `value` without `onChange` → the input is frozen: every
 *   keystroke is undone on the next render, because React keeps writing the
 *   unchanged value back, and React logs "You provided a `value` prop
 *   to a form field without an `onChange` handler".
 *   MASTER: a controlled input is "UI = f(state)" applied to a form field:
 *   the DOM never holds the truth, your state does.
 * ========================================================================== */
import { useId } from 'react'

// [HIGH] value + onChange as props: the parent owns the state, this
//   component only displays it and asks for changes ("lifting state up").
//   WHY: React data flows one way, down the tree. A child can't write into
//   its parent's state; it can only call a function the parent gave it. So
//   the parent passes its setter (or any function) as `onChange`, and the
//   child calls it with the new value.
//   ANGULAR: value = model.required<string>() covers both directions in one
//   declaration (older: @Input() value + @Output() valueChange, the
//   naming that makes [(value)] work). In React the "output" is just a
//   function prop; there's no EventEmitter and no subscription.
//   PITFALL: keeping a copy, `const [text, setText] = useState(value)` →
//   the field stops following the parent: a Reset in the parent changes
//   `value` but the input keeps showing the old text, because useState uses
//   its argument only on the first render.
//   MASTER: decide once who owns each piece of state; everyone else gets it
//   through props. Two copies of one value always drift apart.
interface NameFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export function NameField({ label, value, onChange }: NameFieldProps) {
  // [MEDIUM] useId gives this component instance an id that is unique on the
  //   page and stable across re-renders, to connect <label> and <input>.
  //   WHY: React stores the id on this component's fiber, so every render of
  //   this instance gets the same string, and two NameFields get different
  //   ones. It also matches between server and client rendering.
  //   ANGULAR: no equivalent; you'd hard-code an id or keep a static
  //   counter in the class.
  //   PITFALL: hard-coding `id="name"` → two NameFields on one page share the
  //   id, and clicking the second label focuses the first input.
  //   MASTER: accessible forms need label ↔ input links; useId makes them
  //   safe in reusable components.
  const id = useId()

  return (
    <div className="mt-8 text-left">
      {/* htmlFor, not for: same DOM-property naming as className. */}
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        {label}
      </label>
      {/* [HIGH] onChange fires on every keystroke: it's the DOM `input`
            event, not the DOM `change` event.
            WHY: React's onChange for text fields listens to `input`, so the
            handler runs for each character, paste or deletion. e.target is
            the input element, and e.target.value its current text. The
            handler passes a plain string up, so the parent never sees an
            event object.
            ANGULAR: (input)="..." in a template, and what ngModel listens
            to by default. The DOM's own (change)="..." fires only when the
            field loses focus; React's onChange is not that event.
            PITFALL: `onChange={onChange}` (passing the prop straight
            through) → TypeScript error; run it anyway and the parent's
            state becomes an event object, so the next render crashes with
            "name.trim is not a function".
            MASTER: convert events to plain values at the edge; components
            above talk in data, not DOM events. */}
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="given-name"
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />
    </div>
  )
}
