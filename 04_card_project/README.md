# React + Vite

## Reflection questions

1. Which props does `App` pass to the `Card` component, and how does `Card` use them to display each job?


2. `App` passes data directly to `Card`. Is this prop drilling? What would need to change for the data to be drilled through intermediate components?

3. How does keeping the card UI in a separate reusable component make the job list easier to build and maintain?

## Answers

1. `App` passes `company`, `post`, `datePost`, `tag1`, `tag2`, `pay`, `location`, and `logo`. `Card` uses them to show the company, job title, date, tags, pay, location, and logo. There is a name mismatch: `App` passes `datePost`, but `Card` reads `datePosted`, so the date currently appears blank.


2. No. `App` passes the props directly to `Card`, so there are no intermediate components to drill through. It would be prop drilling if `App` passed data through one or more components that do not use it, just so a deeper component could receive it.


3. A separate `Card` component keeps the job-card layout in one place. `App` can reuse it for every job by mapping over the jobs array and passing different data as props, making the UI easier to update consistently.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
