/*
Program: 07 — generate range
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Array.from()
Concept: generate range
What you will learn:
How to use Array.from() for this specific use case.
*/

const start=5; console.log(Array.from({length:3},(_,i)=>start+i).join(","));

/*
Expected Output:

5,6,7
*/
