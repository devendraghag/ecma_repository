/*
Program: 09 — arrow returning arrow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Arrow Functions
Concept: arrow returning arrow
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const multiplyBy = factor => value => value * factor;
const triple = multiplyBy(3);
console.log(triple(7));

/*
Expected Output:

21
*/
