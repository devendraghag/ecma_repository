/*
Program: 01 — copy array
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Spread Operator
Concept: copy array
What you will learn:
How to use Spread Operator for this specific use case.
*/

const source = [1,2,3];
const copy = [...source];
console.log(copy.join(","));

/*
Expected Output:

1,2,3
*/
