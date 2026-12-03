/*
Program: 10 — immutable state update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Object Spread
Concept: immutable state update
What you will learn:
How to use Object Spread for this use case.
*/

const state={cart:{items:1,total:100},loading:false}; const next={...state,cart:{...state.cart,items:2,total:200}}; console.log(state.cart.items,next.cart.items);

/*
Expected Output:

1 2
*/
