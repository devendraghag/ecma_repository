/*
Program: 10 — validation/configuration logic
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Logical Operators
Concept: validation/configuration logic
What you will learn:
How to use Logical Operators for this use case.
*/

const input={name:"A",age:0}; const name=input.name || "Unknown"; const valid=input.name && input.age>=0; console.log(`${name}:${!!valid}`);

/*
Expected Output:

A:true
*/
