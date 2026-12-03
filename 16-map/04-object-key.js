/*
Program: 04 — object key
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Map
Concept: object key
What you will learn:
How to use Map for this specific use case.
*/

const key={id:1}; const map=new Map([[key,"value"]]); console.log(map.get(key));

/*
Expected Output:

value
*/
