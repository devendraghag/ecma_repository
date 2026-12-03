/*
Program: 08 — common falsy values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Logical Operators
Concept: common falsy values
What you will learn:
How to use Logical Operators for this use case.
*/

console.log([false,0,-0,0n,"",null,undefined,NaN].filter(Boolean).length);

/*
Expected Output:

0
*/
