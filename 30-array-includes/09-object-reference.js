/*
Program: 09 — objects use identity
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.includes()
Concept: objects use identity
What you will learn:
How to use Array.includes() for this specific use case.
*/

const obj={id:1}; console.log([obj].includes(obj),[obj].includes({id:1}));

/*
Expected Output:

true false
*/
