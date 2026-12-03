/*
Program: 07 — nested data
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Destructuring Assignment
Concept: nested data
What you will learn:
How to use Destructuring Assignment for this specific use case.
*/

const user={address:{city:"Mumbai"}};
const {address:{city}}=user;
console.log(city);

/*
Expected Output:

Mumbai
*/
