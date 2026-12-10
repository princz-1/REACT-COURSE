# Short Interview Answers

## 1. What are CSS Modules in React?

CSS Modules are local stylesheet files that keep component styles scoped to the component instead of applying them globally. In this folder, the Header and Button components use `header.module.css` and `button.module.css`.

## 2. How do we use a CSS Module in a component?

Import the stylesheet into the component and use the imported object as the `className`. For example, `header.jsx` imports `header.module.css` and uses `styles.header` and `styles.btn`.

## 3. Why can both components use a class named `btn`?

CSS Modules generate locally scoped class names, so the `.btn` class in `header.module.css` and the `.btn` class in `button.module.css` do not overwrite or conflict with each other. This makes reusable names such as `btn` safe across components.

## 4. What is the difference between global CSS and CSS Modules?

Regular CSS classes are global, so a class name can affect elements throughout the application. CSS Modules are scoped by default, which reduces naming conflicts and keeps component-specific styles isolated.

## 5. How should component CSS files be organized?

Keep the stylesheet next to the component that owns it and give it a `.module.css` name. This course keeps `header.jsx` with `header.module.css` and `button.jsx` with `button.module.css`, making the code easier to maintain and understand.
