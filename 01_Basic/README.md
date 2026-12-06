# Short Interview Answers

## 1. What is React?

React is a JavaScript library for building user interfaces. We split the UI into small reusable pieces called components, and React updates only the parts of the screen that change.

## 2. Why did Facebook build it?

Facebook's app had a lot of changing data, and updating the page manually with plain JavaScript caused bugs and was hard to manage. React was built to make big UIs easy to maintain and fast to update.

## 3. Library vs Framework

A library is code I call when I need it, so I stay in control. A framework controls the flow and calls my code. Easy way to remember: if I call it, it's a library, and if it calls me, it's a framework.

## 4. Virtual DOM vs Real DOM

The real DOM is the browser's page structure, and updating it again and again is slow. The Virtual DOM is a lightweight copy in memory. When data changes, it compares the old copy with the new one, finds the difference, and updates only that part in the real DOM.

## 5. SPA vs MPA (Single-Page Application vs Multi-Page Application)

In an MPA, every click loads a new page from the server. In an SPA, the page loads once, and then only the content changes, so it feels faster and smoother. SPAs are great for apps like Gmail, and MPAs are better for SEO-heavy sites like blogs.

## 6. Why does React dominate the frontend?

Reusable components, easy-to-read code, good performance, a huge community and ecosystem, and strong support from Meta. It also works for mobile with React Native, and there are plenty of jobs.
