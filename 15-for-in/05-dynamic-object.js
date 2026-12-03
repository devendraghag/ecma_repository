/*
Program: 05 — dynamic property processing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: for...in
Concept: dynamic property processing
What you will learn:
How to use for...in for this specific use case.
*/

const scores={math:80,eng:90};
let total=0;
for(const key in scores) total+=scores[key];
console.log(total);

/*
Expected Output:

170
*/
