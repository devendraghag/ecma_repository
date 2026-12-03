/*
Program: 09 — destructure returned values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Destructuring Assignment
Concept: destructure returned values
What you will learn:
How to use Destructuring Assignment for this specific use case.
*/

function stats(){return [5,10];}
const [min,max]=stats();
console.log(min,max);

/*
Expected Output:

5 10
*/
