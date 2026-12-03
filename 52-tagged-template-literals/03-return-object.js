/*
Program: 03 — return structured result
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Tagged Template Literals
Concept: return structured result
What you will learn:
How to use Tagged Template Literals for this use case.
*/

function inspect(strings,...values){return {strings:[...strings],values};} console.log(JSON.stringify(inspect`A${1}B${2}`));

/*
Expected Output:

{"strings":["A","B",""],"values":[1,2]}
*/
