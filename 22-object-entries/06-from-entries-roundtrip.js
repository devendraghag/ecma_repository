/*
Program: 06 — round trip
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.entries()
Concept: round trip
What you will learn:
How to use Object.entries() for this specific use case.
*/

const obj={a:1,b:2}; const copy=Object.fromEntries(Object.entries(obj)); console.log(copy.b);

/*
Expected Output:

2
*/
