/*
Program: 08 — compare with map().flat()
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.flatMap()
Concept: compare with map().flat()
What you will learn:
How to use Array.flatMap() for this use case.
*/

const a=[1,2].flatMap(n=>[n,n]); const b=[1,2].map(n=>[n,n]).flat(); console.log(a.join(",")===b.join(","));

/*
Expected Output:

true
*/
