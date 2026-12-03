/*
Program: 08 — inherited properties excluded
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.keys()
Concept: inherited properties excluded
What you will learn:
How to use Object.keys() for this specific use case.
*/

const parent={x:1}; const child=Object.create(parent); child.y=2; console.log(Object.keys(child).join(","));

/*
Expected Output:

y
*/
