/* ============================================================================
 * StatusBadge.tsx: a small pill that shows a task's status in its own color.
 *
 * [HIGH] className is a plain string, so combining classes is plain
 *   JavaScript.
 *   WHY: React has no class-binding syntax. Whatever string you compute
 *   during render becomes the element's `class` attribute on commit; React
 *   compares it with the previous string and writes it only if it changed.
 *   Picking a variant is just choosing which generated names go into the
 *   string.
 *   ANGULAR: [class.done]="status() === 'done'", [class]="status()" or
 *   [ngClass]="{ done: status() === 'done' }". Angular adds and removes
 *   individual classes on a living element and keeps classes it didn't set;
 *   React replaces the whole attribute with the string you return.
 *   PITFALL: adding a class by hand, e.g. `el.classList.add('pulse')` from a
 *   ref → it vanishes on the next render that changes className, because
 *   React writes the full string it computed and knows nothing about yours.
 *   MASTER: every class an element has should be derivable from props and
 *   state during render.
 * ========================================================================== */
import styles from './StatusBadge.module.scss'

export type Status = 'todo' | 'active' | 'done'

const labels: Record<Status, string> = {
  todo: 'Not started',
  active: 'In progress',
  done: 'Done',
}

interface StatusBadgeProps {
  status: Status
}

export function StatusBadge({ status }: StatusBadgeProps) {
  // PRACTICE [MEDIUM] Name the CSS-module classes after the prop values, and
  //   look the variant up with styles[status].
  //   WHY: `styles` is an ordinary object built by Vite ({ badge: '_badge_…',
  //   todo: '_todo_…', … }), so the lookup is a property read. The type of
  //   the object is `{ readonly [key: string]: string }`: any key
  //   type-checks, whether or not the class exists.
  //   ANGULAR: [class]="status()" with classes named after the values works
  //   the same way, minus the renaming.
  //   PITFALL: renaming `.active` to `.inProgress` in the .scss → this badge
  //   renders class="_badge_… undefined", loses its color, and neither tsc
  //   nor the console complains, because styles.active is just a missing key.
  //   MASTER: in production, a helper builds this string: Startline's `cn()`
  //   (clsx + tailwind-merge) takes conditionals like
  //   cn(styles.badge, isDone && styles.done) and drops falsy parts. With
  //   two always-present parts, a template string is enough here.
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
