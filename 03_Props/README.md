# Short Interview Answers

## 1. What are props in React?

Props are inputs passed from a parent component to a child component. They let a component receive and display dynamic data.

## 2. How are props passed to a component?

Props are passed as attributes when the component is rendered. In this folder, `App.jsx` passes `user`, `age`, and `img` props to each `Card` component.

## 3. How are props received inside a component?

Props are received as an argument in a functional component. The `Card` component uses `props.user`, `props.age`, and `props.img` to access the passed values.

## 4. Are props read-only?

Yes. Props should be treated as read-only by the child component. A child should not modify its props directly; it should use them only to build the UI.

## 5. What is the difference between props and state?

Props are data passed into a component from its parent. State is data managed inside a component that can change over time.

## 6. How do string, number, and expression props differ?

String values can use quotes, such as `user='Prince'`. Numbers and JavaScript expressions use curly braces, such as `age={18}` or `img={imageUrl}`.

## 7. How does component reuse work with props?

The same `Card` component can display different content when different props are passed to it. Here, Prince, Shubh, and Parth use the same component with different values.

## 8. Can props be used in JSX?

Yes. Props can be inserted into JSX using curly braces. The `Card` component uses `{props.user}`, `{props.age}`, and `{props.img}` to render and use prop values.

## 9. What is prop drilling?

Prop drilling is passing props through multiple intermediate components even when those components do not use the data. It happens when data must travel from a parent component down to a deeply nested child.
