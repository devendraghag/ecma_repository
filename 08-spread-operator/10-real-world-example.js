/*
Program: 10 — immutable-style state update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Spread Operator
Concept: immutable-style state update
What you will learn:
How to use Spread Operator for this specific use case.
*/

const state = { user:{name:"A"}, count:1 };
const next = { ...state, count: state.count + 1 };
console.log(state.count, next.count);

/*
Expected Output:

1 2
*/
