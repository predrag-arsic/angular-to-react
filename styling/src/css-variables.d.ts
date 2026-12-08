/* ============================================================================
 * css-variables.d.ts: teaches TypeScript that React's style prop accepts CSS
 * custom properties such as `--progress`. Types only; nothing runs.
 *
 * [MEDIUM] Module augmentation adds a key pattern to React's CSSProperties.
 *   WHY: the style prop is typed as React.CSSProperties, a list of known CSS
 *   properties in camelCase. `--progress` isn't one, so tsc rejects it
 *   ("Object literal may only specify known properties"). Declaring the same
 *   interface again inside `declare module 'react'` merges into React's
 *   interface; the template-literal key `--${string}` allows any name that
 *   starts with two dashes and nothing else.
 *   ANGULAR: no equivalent needed; `[style.--progress]="value()"` is a
 *   template binding, which the template type checker doesn't validate
 *   against a list of CSS properties.
 *   PITFALL: the common shortcut `style={{ '--progress': value } as
 *   CSSProperties}` → the cast also hides real typos in the same object
 *   (`{ colr: 'red' } as CSSProperties` compiles), because `as` turns
 *   checking off for the whole literal.
 *   MASTER: widen a library type once, narrowly, instead of casting at every
 *   call site.
 * ========================================================================== */
import 'react'

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number
  }
}
