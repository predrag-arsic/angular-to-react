/* ============================================================================
 * ProgressBar.tsx: a horizontal bar filled to `value` percent.
 *
 * [HIGH] React's style prop takes a JavaScript object, not a CSS string.
 *   WHY: JSX attributes are object properties, so `style` is an object with
 *   camelCase keys (`backgroundColor`, `zIndex`). On commit React compares it
 *   key by key with the previous render's object and writes only the keys
 *   that changed, through `el.style.backgroundColor = ...` (or
 *   `el.style.setProperty()` for keys that start with `--`). A number gets
 *   'px' appended for length properties (`width: 50` → `50px`), but not for
 *   unitless ones (`opacity`, `zIndex`, `flex`, `lineHeight`) or for custom
 *   properties.
 *   ANGULAR: [style.width.%]="value()" or [style]="{ width: value() + '%' }".
 *   Angular's binding can carry the unit in its name; React has no unit
 *   suffix syntax, so you write the unit into a string or let the px rule
 *   apply.
 *   PITFALL: `style="width: 40%"` (HTML habit) → tsc error, and at runtime
 *   React throws "The `style` prop expects a mapping from style properties to
 *   values, not a string." and the app doesn't render.
 *   MASTER: inline styles are for values only known at runtime. Everything
 *   static stays in the stylesheet, where :hover, media queries and
 *   transitions work; the style prop can't express any of those.
 * ========================================================================== */
import styles from './ProgressBar.module.scss'

interface ProgressBarProps {
  value: number
  label: string
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    // PRACTICE [HIGH] Pass the runtime value as a CSS custom property and let
    //   the stylesheet decide how to draw it.
    //   WHY: React writes one property, `--progress: 40`, on the track. The
    //   fill inside inherits it, and ProgressBar.module.scss turns it into a
    //   transform. The color, the transition and the reduced-motion rule all
    //   stay in CSS, and a designer can change how progress looks without
    //   touching this component.
    //   ANGULAR: [style.--progress]="value()" does the same in a template.
    //   PITFALL: `style={{ width: `${value}%` }}` on the fill → works, but
    //   each change resizes the element, so the browser recalculates layout
    //   on every step of the transition. The custom property drives a
    //   transform instead, which the GPU compositor animates without layout.
    //   MASTER: React owns the data, CSS owns the presentation; a custom
    //   property is the narrow interface between them.
    //
    // PRACTICE [MEDIUM] Give a custom-made widget its ARIA role and values.
    //   WHY: a <div> means nothing to a screen reader. role="progressbar"
    //   with aria-valuenow/min/max and a label is announced as "Upload
    //   progress, 40 percent". The native <progress> element would be the
    //   first choice, but its bar can only be styled through browser-specific
    //   pseudo-elements, which would bury this lesson.
    //   ANGULAR: identical attributes; in a template they need the attr.
    //   prefix ([attr.aria-valuenow]="value()"), while JSX writes aria-*
    //   props straight through as attributes.
    //   MASTER: style is half the job; the accessibility tree is the other.
    <div
      className={styles.track}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      style={{ '--progress': value }}
    >
      <div className={styles.fill} />
    </div>
  )
}
