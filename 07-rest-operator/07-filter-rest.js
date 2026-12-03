/*
Program: 07 — filter collected arguments
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Rest Operator
Concept: filter collected arguments
What you will learn:
How to use Rest Operator for this specific use case.
*/

function evens(...numbers) { return numbers.filter(n=>n%2===0); }
console.log(evens(1,2,3,4).join(","));

/*
Expected Output:

2,4
*/
