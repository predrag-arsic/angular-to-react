# !tsconfig.md: tsconfig.json, tsconfig.app.json and tsconfig.node.json

TypeScript settings for this app, copied unchanged from `hello-world/`.
`tsc -b` (in `npm run build` and `npm run typecheck`) and your editor read
them; Vite doesn't, because it strips types without checking them.

## [HIGH] tsconfig.json only lists projects; it isn't a base config

**WHY:** `tsconfig.json` has `"files": []` and two `references`. `tsc -b`
builds each referenced project with its own settings: `tsconfig.app.json`
checks `src/` with browser types (DOM, `vite/client`), `tsconfig.node.json`
checks `vite.config.ts` with Node types. Neither extends the other.
**ANGULAR:** in an Angular workspace `tsconfig.json` is the base, and
`tsconfig.app.json` and `tsconfig.spec.json` `extends` it. Here the root is a
"solution" file that only points at the others.
**PITFALL:** adding `"strict": false` to `tsconfig.json` → no effect at all,
because nothing reads compiler options from a file with no sources. Change
`tsconfig.app.json` instead.
**MASTER:** when a setting "does nothing", check which project actually
compiles the file.

## [MEDIUM] `types: ["vite/client"]` is what makes `import styles from
'./X.module.scss'` type-check

**WHY:** `vite/client` declares modules for `*.module.scss` (and css, sass,
less, …) whose default export is
`CSSModuleClasses = { readonly [key: string]: string }`. That's why
`styles.anything` compiles: the type allows any key, so a class-name typo is
`undefined` at runtime instead of a type error (see `src/StatusBadge.tsx`).
`src/css-variables.d.ts` is picked up because `"include": ["src"]` covers it.
**ANGULAR:** no counterpart; Angular templates don't import stylesheets as
values, so there is nothing to type.
**PITFALL:** removing `"vite/client"` from `types` → every
`import styles from './X.module.scss'` fails with "Cannot find module", and so
do imports of images and `import.meta.env`.
**MASTER:** if you want typed class names, a tool like
typed-css-modules generates a `.d.ts` per stylesheet; most teams accept the
loose type.

## Setting by setting

| Setting | What it does here | Angular | If you change it |
|---|---|---|---|
| `references` (tsconfig.json) | lists the two projects `tsc -b` builds | none; the base is extended | remove one → that project's files go unchecked |
| `jsx: "react-jsx"` (app) | tells tsc that JSX means `jsx()` calls from react/jsx-runtime | none; templates are compiled by Angular | `"preserve"` → still type-checks, and the app still runs, because `noEmit` means tsc never outputs JS and Vite compiles JSX with its own transform |
| `types: ["vite/client"]` (app) | types for `*.module.scss`, assets and `import.meta.env` | none | see above |
| `allowImportingTsExtensions` | allows `import { App } from './App.tsx'` | the CLI resolves without extensions | remove it → imports with `.tsx` fail to type-check |
| `noUnusedLocals` | an unused variable is an error | same tsconfig option | turn off → dead code passes the build |
