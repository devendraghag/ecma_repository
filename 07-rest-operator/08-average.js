/*
Program: 08 — average arbitrary values
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Rest Operator
Concept: average arbitrary values
What you will learn:
How to use Rest Operator for this specific use case.
*/

function average(...numbers) { return numbers.reduce((a,b)=>a+b,0)/numbers.length; }
console.log(average(10,20,30));

/*
Expected Output:

20
*/
