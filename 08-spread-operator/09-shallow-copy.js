/*
Program: 09 — shallow copy caveat
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Spread Operator
Concept: shallow copy caveat
What you will learn:
How to use Spread Operator for this specific use case.
*/

const original = { nested:{value:1} };
const copy = { ...original };
copy.nested.value = 9;
console.log(original.nested.value);

/*
Expected Output:

9
*/
