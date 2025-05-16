### Basic Hooks
## useState:

Enables functional components to manage state. It returns an array containing the current state value and a function to update it.
# useEffect:
Manages side effects in functional components, such as data fetching, subscriptions, or manually changing the DOM. It runs after every render by default.
## useContext:
---------
Allows functional components to access context values, making it easier to share data between components without prop drilling.
Additional Hooks:
================
## useReducer:
===========
An alternative to useState for managing complex state logic. It takes a reducer function and an initial state, returning the current state and a dispatch function.
## useCallback:
==============

Memoizes a callback function, returning a memoized version that only changes if its dependencies change. This is useful for optimizing performance by preventing unnecessary re-renders.
## useMemo:
========
Memoizes a value, returning a memoized version that only changes if its dependencies change. Similar to useCallback, it helps optimize performance.
## useRef:
Creates a mutable reference that persists across renders. It is commonly used to access DOM elements or store values that don't trigger re-renders.
useImperativeHandle:
Customizes the instance value that is exposed to parent components when using ref.
## useLayoutEffect:
Similar to useEffect, but it fires synchronously after all DOM mutations. Use this when you need to make DOM measurements or perform mutations synchronously.
## useDebugValue:
Used for debugging custom hooks. It displays a label in React DevTools for custom hooks.
Rules of Hooks
Hooks should only be called at the top level of a functional component or custom hook, before any early returns.
Hooks should not be called inside loops, conditions, or nested functions.
Custom hooks should also follow these rules, and their names should start with "use".
Benefits of Using Hooks

Simpler code:
Hooks allow for more concise and readable code compared to class components.
Reusability:

Custom hooks enable the extraction of stateful logic for reuse across multiple components.
Improved performance:

Hooks like useCallback and useMemo can optimize performance by preventing unnecessary re-renders.

Functional paradigm:
===================
Hooks promote a more functional approach to React development.
