/*
Program: 08 — chain after non-mutating sort
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.toSorted()
Concept: chain after non-mutating sort
What you will learn:
How to use Array.toSorted() for this use case.
*/

console.log([3,1,2].toSorted((a,b)=>a-b).map(x=>x*10).join(","));

/*
Expected Output:

10,20,30
*/
