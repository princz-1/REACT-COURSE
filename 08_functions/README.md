# Short Interview Answers

## 1. What is a function in JavaScript?

A function is a reusable block of code that performs a task. In this project, `scroll` checks a value and logs a message based on whether it is positive or not.

## 2. What is an arrow function?

An arrow function is a concise way to write a function using `=>`. This project uses arrow functions for both `scroll` and the `onWheel` event handler.

## 3. What is the difference between a parameter and an argument?

A parameter is the variable listed in a function definition, while an argument is the actual value passed when the function is called. Here, `val` is the parameter, and `elem.deltaY` is passed as its argument.

## 4. What is a callback function?

A callback is a function passed to another part of a program to be called later. React calls the function provided to `onWheel` when the user scrolls over the element.

## 5. What does the `onWheel` event handler do here?

It responds to wheel activity over the element. React passes an event object to the handler, and `elem.deltaY` indicates the direction and amount of the wheel movement.

## 6. How does the `scroll` function use a conditional?

It checks whether `val` is greater than zero. A positive wheel delta generally means scrolling down; zero or a negative value follows the `else` branch.

## 7. What is the difference between `return` and `console.log()`?

`return` sends a value back to the code that called a function. `console.log()` only writes a message to the console. The `scroll` function logs messages but has no `return`, so it returns `undefined`.

## 8. What is a pure function?

A pure function returns the same output for the same input and does not cause side effects. The `scroll` function in this project is not pure because it writes messages to the console.

## 9. Why put logic in a separate function?

Separating the `scroll` logic makes the event handler easier to read and gives the behavior a clear place to change or test. It also makes that logic easier to reuse if another event needs it.
