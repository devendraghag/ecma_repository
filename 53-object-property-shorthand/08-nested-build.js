/*
Program: 08 — nested object with shorthand
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object Property Shorthand
Concept: nested object with shorthand
What you will learn:
How to use Object Property Shorthand for this use case.
*/

const city="Mumbai"; const address={city}; const user={address}; console.log(user.address.city);

/*
Expected Output:

Mumbai
*/
