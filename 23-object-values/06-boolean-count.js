/*
Program: 06 — count truthy flags
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Object.values()
Concept: count truthy flags
What you will learn:
How to use Object.values() for this specific use case.
*/

const flags={a:true,b:false,c:true}; console.log(Object.values(flags).filter(Boolean).length);

/*
Expected Output:

2
*/
