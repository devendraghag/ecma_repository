/*
Program: 05 — only one level is flattened
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.flatMap()
Concept: only one level is flattened
What you will learn:
How to use Array.flatMap() for this use case.
*/

console.log(JSON.stringify([1,2].flatMap(n => [[n,n+1]])));

/*
Expected Output:

[[1,2],[2,3]]
*/
