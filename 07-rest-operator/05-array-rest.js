/*
Program: 05 — array destructuring rest
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Rest Operator
Concept: array destructuring rest
What you will learn:
How to use Rest Operator for this specific use case.
*/

const [first, ...remaining] = [10,20,30,40];
console.log(first, remaining.join(","));

/*
Expected Output:

10 20,30,40
*/
