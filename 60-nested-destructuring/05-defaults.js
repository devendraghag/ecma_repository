/*
Program: 05 — nested defaults
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Nested Destructuring
Concept: nested defaults
What you will learn:
How to use Nested Destructuring for this use case.
*/

const user={address:{}}; const {address:{city="Unknown"}}=user; console.log(city);

/*
Expected Output:

Unknown
*/
