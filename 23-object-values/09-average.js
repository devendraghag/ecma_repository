/*
Program: 09 — average
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.values()
Concept: average
What you will learn:
How to use Object.values() for this specific use case.
*/

const vals=Object.values({math:80,eng:90}); console.log(vals.reduce((a,b)=>a+b,0)/vals.length);

/*
Expected Output:

85
*/
