/*
Program: 07 — function wrapper
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Higher-Order Functions
Concept: function wrapper
What you will learn:
How to use Higher-Order Functions for this use case.
*/

function trace(fn){return (...args)=>`result:${fn(...args)}`;} const add=(a,b)=>a+b; console.log(trace(add)(2,3));

/*
Expected Output:

result:5
*/
