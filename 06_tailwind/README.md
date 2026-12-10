# Short Interview Answers

## 1. What is Tailwind CSS?

Tailwind CSS is a utility-first CSS framework. It provides small CSS classes for styling directly in JSX, such as `h-screen`, `w-full`, and `bg-gray-500`.

## 2. Why do we use Tailwind CSS?

Tailwind helps create responsive UIs quickly without writing many custom CSS class names. It also keeps styling close to the component and provides consistent spacing, colors, and layouts.

## 3. How do we implement Tailwind CSS in a Vite React project?

Install Tailwind and the Tailwind Vite plugin, then add `tailwindcss()` to `vite.config.js`. In this project, Tailwind is imported in `src/index.css` with `@import "tailwindcss";`.

## 4. What is a utility class in Tailwind?

A utility class is a prebuilt class that performs one small styling task. For example, `w-full` sets the width to 100%, `h-screen` sets the height to the viewport height, and `bg-gray-500` adds a gray background.

## 5. How are Tailwind styles applied in React?

Tailwind utilities are added through the JSX `className` attribute. In `App.jsx`, `className="h-screen w-full bg-gray-500"` applies height, width, and background styles to the heading.

## 6. What is the utility-first approach?

The utility-first approach uses many small, reusable classes instead of creating separate CSS classes for every design. It lets developers build layouts by combining utilities in the HTML or JSX.

## 7. What is a responsive utility in Tailwind?

A responsive utility changes styles at a specific screen breakpoint, such as `sm:`, `md:`, or `lg:`. For example, `md:w-1/2` applies a 50% width only at the medium breakpoint and above.

## 8. What are hover and state variants in Tailwind?

State variants apply styles when an element is in a particular state. For example, `hover:bg-blue-600` changes the background on hover, and `focus:outline-none` removes the default outline when an input is focused.

## 9. What is the difference between Tailwind CSS and regular CSS?

Regular CSS usually defines custom classes and separates styles from JSX or HTML. Tailwind uses reusable utility classes directly in JSX and avoids much custom CSS, while regular CSS offers complete control in separate stylesheet files.
