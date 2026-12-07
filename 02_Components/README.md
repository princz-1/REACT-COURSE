# Short Interview Answers

## 1. What is a React component?

A React component is an independent, reusable piece of UI. A component can contain JavaScript, JSX, and styling, and it describes what should appear on the screen.

## 2. What are functional components?

A functional component is a JavaScript function that returns JSX. In this folder, `Navbar` and `Card` are functional components, and React uses them to build the UI.

## 3. Why do component names start with a capital letter?

React treats names starting with a lowercase letter as built-in HTML elements. A capital letter tells React to treat the name as a custom component, such as `<Navbar />` or `<Card />`.

## 4. How do we create and use a component in React?

Create the component in a separate `.jsx` file, export it from that file, and import it into the file where it is needed. For example, `App.jsx` imports `Navbar` and `Card`, then renders them.

## 5. What is JSX?

JSX is a syntax that lets us write HTML-like code inside JavaScript. React uses JSX to describe the UI, and tools such as Vite compile it into regular JavaScript.

## 6. How does component reuse work?

React components can be used multiple times with the same code. In `App.jsx`, the `Card` component is rendered three times, so three card elements appear on the page.

## 7. What is the difference between a component and an element?

A component is a reusable function or class that creates UI. A React element is the JSX object produced when React renders that component, such as `<Card />`.

## 8. What is a parent component and a child component?

`App` is the parent component because it renders `Navbar` and `Card`. `Navbar` and `Card` are child components of `App`.
