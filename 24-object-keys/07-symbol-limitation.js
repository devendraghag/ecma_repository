/*
Program: 07 — symbols excluded
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object.keys()
Concept: symbols excluded
What you will learn:
How to use Object.keys() for this specific use case.
*/

const s=Symbol("x"); const obj={a:1,[s]:2}; console.log(Object.keys(obj).join(","));

/*
Expected Output:

a
*/
