/*
Program: 08 — insert without mutation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Spread Operator
Concept: insert without mutation
What you will learn:
How to use Spread Operator for this specific use case.
*/

const values = [1,4];
const updated = [values[0],2,3,values[1]];
console.log(updated.join(","));

/*
Expected Output:

1,2,3,4
*/
