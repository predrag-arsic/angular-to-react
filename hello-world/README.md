# Hello World (React for Angular developers)

The smallest React + TypeScript app: one component, `HelloWorld`, rendered
into the page. Every file has teaching comments that compare React to Angular.

## Run it

```bash
npm install
npm run dev        # like `ng serve`: http://localhost:5173
npm run typecheck  # Vite doesn't type-check; run this (or `npm run build`)
npm run build      # like `ng build`: output in dist/
```

## Where the Angular pieces went

| Angular                                       | Here                                                |
| --------------------------------------------- | --------------------------------------------------- |
| `ng new` / `ng serve` / `ng build`            | `npm create vite` / `npm run dev` / `npm run build` |
| `angular.json` (build, serve, styles)         | `vite.config.ts`, `package.json` scripts            |
| `src/index.html` with `<app-root>`            | `index.html` with `<div id="root">`                 |
| `main.ts`: `bootstrapApplication(...)`        | `src/main.tsx`: `createRoot(...).render(...)`       |
| `src/styles.css` with `@import 'tailwindcss'` | `src/index.css`, same line                          |
| `hello-world.component.ts` + `.html` + `.css` | `src/HelloWorld.tsx` (styles are Tailwind classes)  |
| `value = model<string>()`, `[(value)]="name"` | `src/NameField.tsx`: `value` + `onChange` props     |
| container + presentational components         | `src/HelloWorld.tsx` (smart) + `src/Greeting.tsx`   |

Read the files in this order: `index.html` → `src/main.tsx` →
`src/HelloWorld.tsx` → `src/Greeting.tsx` → `src/NameField.tsx` → `vite.config.ts`.
