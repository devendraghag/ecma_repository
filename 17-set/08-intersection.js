/*
Program: 08 — manual intersection
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Set
Concept: manual intersection
What you will learn:
How to use Set for this specific use case.
*/

const a=new Set([1,2,3]), b=new Set([2,3,4]); const i=[...a].filter(x=>b.has(x)); console.log(i.join(","));

/*
Expected Output:

2,3
*/
