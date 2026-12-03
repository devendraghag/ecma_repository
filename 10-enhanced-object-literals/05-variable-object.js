/*
Program: 05 — object from local variables
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Enhanced Object Literals
Concept: object from local variables
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

function build(id,name){return {id,name};}
console.log(JSON.stringify(build(1,"A")));

/*
Expected Output:

{"id":1,"name":"A"}
*/
