# !package.json.md: package.json and package-lock.json

`package.json` names the app's dependencies and its npm scripts; `npm install`
reads it and writes the exact resolved versions to `package-lock.json`. Both
are the same as in `hello-world/`, plus one new dev dependency:
`sass-embedded`, the Sass compiler Vite uses for `.scss` files.

## [HIGH] Sass is your dependency here, not the framework's

**WHY:** Vite's CSS pipeline knows how to call Sass, but doesn't ship it.
When it meets a `.scss` import, it loads `sass-embedded` (or, failing that,
`sass`) from `node_modules`. `sass-embedded` runs the native Dart Sass
compiler in a separate process, which is faster than the pure-JavaScript
`sass` package; it pulls `sass` in as its own fallback for platforms without
a native binary, which is why both appear in the lockfile.
**ANGULAR:** `@angular/build` bundles Sass and picks its version, so
`styleUrl: './x.component.scss'` works in a fresh `ng new` app. You upgrade
Sass by upgrading Angular.
**PITFALL:** `npm install sass-embedded` without `-D` → it lands in
`dependencies`. The app still works, but the field now claims the browser
needs a compiler that only the build uses. It matters when this package is a
library others install (they'd download Sass too) and for audits that treat
runtime dependencies differently.
**MASTER:** `dependencies` is what ships in the bundle (`react`,
`react-dom`); `devDependencies` is everything that runs only at build time
(`vite`, `typescript`, `sass-embedded`).

## [MEDIUM] Same scripts as hello-world

**WHY:** `dev` starts Vite's dev server, `build` runs `tsc -b` and then
`vite build`, `typecheck` runs only `tsc -b`, `lint` runs oxlint. None of them
needs a Sass flag: Vite finds `.scss` imports by extension (see
`vite.config.ts`).
**ANGULAR:** `ng serve`, `ng build`, `ng lint` from `angular.json` targets.
**MASTER:** `npm run build` is the only script that both type-checks and
compiles every stylesheet, so run it before you push.

## Setting by setting

| Setting | What it does here | Angular | If you change it |
|---|---|---|---|
| `"name": "styling"` | npm's name for this folder's package | `name` in angular.json projects | nothing visible; it isn't published |
| `devDependencies.sass-embedded` | the Sass compiler Vite calls | bundled inside `@angular/build` | remove it → `.scss` imports fail with "Preprocessor dependency not found" |
| `"type": "module"` | `.js` config files are ES modules | the CLI hides this | `"commonjs"` → `import` in JS configs breaks |
| `scripts.build` | `tsc -b && vite build` | `ng build` | drop `tsc -b` → type errors ship, because Vite doesn't type-check |
