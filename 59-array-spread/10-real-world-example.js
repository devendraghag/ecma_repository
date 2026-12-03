/*
Program: 10 — immutable collection update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array Spread
Concept: immutable collection update
What you will learn:
How to use Array Spread for this use case.
*/

const items=[{id:1},{id:2}]; const next=[...items,{id:3}]; console.log(items.length,next.length);

/*
Expected Output:

2 3
*/
