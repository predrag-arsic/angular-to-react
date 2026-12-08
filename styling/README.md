# Styling: CSS and SCSS (React for Angular developers)

A small card with a progress bar, a status badge and a compact-layout toggle,
styled with SCSS. Every visual change comes from React state, so the files
show how styles follow state in React and how that differs from Angular's
`[class.x]`, `[style.x]` and component stylesheets. Each file has teaching
comments; the `!*.md` files explain the config files.

## Run it

```bash
npm install
npm run dev        # like `ng serve`: http://localhost:5173 (5174 from .claude/launch.json)
npm run typecheck  # Vite doesn't type-check
npm run build      # type-checks, compiles all SCSS, bundles into dist/
```

## Where the Angular pieces went

| Angular                                                     | Here                                                   |
| ----------------------------------------------------------- | ------------------------------------------------------ |
| `src/styles.scss` in angular.json                           | `src/index.scss`, imported in `src/main.tsx`           |
| `styleUrl: './app.component.scss'` (emulated encapsulation) | `import styles from './App.module.scss'` (CSS modules) |
| shared `_variables.scss` / `@use`                           | `src/_tokens.scss`, `@use 'tokens' as t`               |
| `[class.compact]="compact()"`, `[ngClass]`                  | ``className={compact ? `${a} ${b}` : a}``              |
| `[style.--progress]="progress()"`, `[style.width.%]`        | `style={{ '--progress': value }}`                      |
| `[disabled]`, `[checked]` + `(change)`                      | `disabled={...}`, `checked={...}` + `onChange`         |
| Sass bundled in the Angular CLI                             | `sass-embedded` dev dependency, used by Vite           |

Read the files in this order: `src/_tokens.scss` → `src/index.scss` →
`src/main.tsx` → `src/App.tsx` + `src/App.module.scss` →
`src/StatusBadge.tsx` + `.module.scss` → `src/ProgressBar.tsx` +
`.module.scss` → `src/css-variables.d.ts` → `vite.config.ts`.
