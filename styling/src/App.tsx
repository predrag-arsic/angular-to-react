/* ============================================================================
 * App.tsx: a card with a progress bar, a status badge, buttons that change
 * the progress, and a checkbox for a compact layout. Every visual change on
 * the page is driven by two pieces of state.
 *
 * [CRITICAL] Styles follow state through re-rendering: state changes, React
 *   calls App() again, and the classes and style values it returns are the
 *   new look.
 *   WHY: a setter (setProgress, setCompact) schedules a render. React calls
 *   App(), which computes `status` and the className strings from the new
 *   state, and calls ProgressBar and StatusBadge with new props. Then
 *   reconciliation compares the new elements with the old ones, and the
 *   commit writes only what differs: one `class` attribute, one
 *   `--progress` value, one text node. The browser then restyles and repaints
 *   from those few DOM writes.
 *   ANGULAR: change detection re-reads [class.compact]="compact()" and
 *   [style.--progress]="progress()" on the living component and updates each
 *   binding that changed. Same result, different mechanism: Angular checks
 *   bindings, React re-runs the function and diffs its output.
 *   PITFALL: keeping the look in a separate variable outside state, e.g.
 *   `let compact = false` and `compact = !compact` in the handler → the
 *   checkbox doesn't stay checked and the class never appears, because
 *   nothing scheduled a render and the next call starts from `false` again.
 *   MASTER: you never "change a style" in React; you change state, and the
 *   style is a function of it.
 * ========================================================================== */
import { useState } from 'react'
import styles from './App.module.scss'
import { ProgressBar } from './ProgressBar.tsx'
import { StatusBadge, type Status } from './StatusBadge.tsx'

const step = 10

function statusFor(progress: number): Status {
  if (progress === 0) return 'todo'
  if (progress === 100) return 'done'
  return 'active'
}

export function App() {
  const [progress, setProgress] = useState(40)
  const [compact, setCompact] = useState(false)

  // PRACTICE [CRITICAL] Derive values from state during render; don't store
  //   them in state too.
  //   WHY: status is fully determined by progress, so computing it here
  //   means it can never disagree with progress. A second useState for it
  //   would need updating in every handler (or in an effect, which renders
  //   twice: once stale, once fixed).
  //   ANGULAR: status = computed(() => statusFor(this.progress())). React
  //   needs no computed(): the whole function re-runs on every render, so a
  //   plain const is always fresh.
  //   PITFALL: `const [status, setStatus] = useState(statusFor(progress))` →
  //   the badge stays "In progress" at 100%, because the initial value is
  //   only read on the first render.
  //   MASTER: the less state you have, the fewer ways it can be wrong.
  const status = statusFor(progress)

  // PRACTICE [HIGH] Use an updater function when the next value depends on
  //   the previous one.
  //   WHY: `progress` is a constant captured by this render (a snapshot).
  //   Updates are queued and applied in order during the next render; the
  //   updater receives the latest queued value `p`, so two updates queued
  //   before a render chain (40 → 50 → 60) instead of both computing 40 + 10.
  //   ANGULAR: this.progress.update((p) => p + 10). A signal's set() changes
  //   the value at once; a React setter only takes effect in the next render.
  //   PITFALL: `setProgress(progress + step)` called twice in one handler →
  //   adds 10, not 20, because both calls read the same snapshot.
  //   MASTER: clamping inside the updater keeps the invariant (0 to 100) in
  //   one place.
  function changeProgress(delta: number) {
    setProgress((p) => Math.min(100, Math.max(0, p + delta)))
  }

  return (
    // [HIGH] A conditional class is a conditional expression.
    //   WHY: `compact ? a : b` runs during render and yields the class string
    //   for this render. When compact flips, the string changes and React
    //   rewrites the class attribute; .card.compact in App.module.scss then
    //   matches and the nested rules for the title apply.
    //   ANGULAR: <main class="card" [class.compact]="compact()">.
    //   PITFALL: `className={styles.card + compact && styles.compact}` →
    //   `+` binds before `&&`, so this is `(styles.card + compact) &&
    //   styles.compact`. The left side is always a non-empty string
    //   ('_card_…false'), so the result is always just the compact class:
    //   the card loses its background and padding, checkbox or not.
    //   MASTER: build class strings in a readable form (ternary or a
    //   cn()/clsx helper); precedence bugs here fail silently.
    <main
      className={compact ? `${styles.card} ${styles.compact}` : styles.card}
    >
      <header className={styles.header}>
        <h1 className={styles.title}>Upload</h1>
        <StatusBadge status={status} />
      </header>

      <ProgressBar value={progress} label="Upload progress" />
      <p className={styles.value}>{progress}%</p>

      <div className={styles.actions}>
        {/* [HIGH] `disabled` is a DOM property React sets from a boolean;
              the look comes from button:disabled in index.scss.
              WHY: React sets el.disabled = true/false on commit. CSS
              matches :disabled by itself, so no extra class is needed.
              ANGULAR: [disabled]="progress() === 0".
              PITFALL: `disabled="false"` (an HTML habit) → tsc rejects it,
              because the prop is typed boolean. In plain JS it would ship a
              button that is always disabled: the string is truthy, and
              React only logs "Received the string `false` for the boolean
              attribute `disabled`". Pass a boolean expression.
              MASTER: let props carry DOM state and CSS react to it. */}
        <button
          type="button"
          onClick={() => changeProgress(-step)}
          disabled={progress === 0}
        >
          −{step}%
        </button>
        <button
          type="button"
          onClick={() => changeProgress(step)}
          disabled={progress === 100}
        >
          +{step}%
        </button>
      </div>

      <label className={styles.toggle}>
        {/* [HIGH] A controlled checkbox: `checked` comes from state and
              onChange writes it back.
              WHY: React sets el.checked from `compact` on every commit, so
              the DOM can't drift from state. A click toggles the box, React
              fires onChange, setCompact schedules a render, and the new
              render confirms the value. React's onChange for checkboxes
              fires on every click, like the DOM `click`/`input` events.
              ANGULAR: [checked]="compact()" (change)="compact.set(...)", or
              [(ngModel)]; React has no two-way binding, so both directions
              are written out.
              PITFALL: `checked={compact}` without onChange → a read-only
              checkbox that can't be toggled, and a console warning: "You
              provided a `checked` prop to a form field without an
              `onChange` handler."
              MASTER: in React the DOM displays state; it never owns it. */}
        <input
          type="checkbox"
          checked={compact}
          onChange={(e) => setCompact(e.target.checked)}
        />
        Compact layout
      </label>
    </main>
  )
}
