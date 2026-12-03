/*
Program: 09 — manual difference
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Set
Concept: manual difference
What you will learn:
How to use Set for this specific use case.
*/

const a=new Set([1,2,3]), b=new Set([2]); const d=[...a].filter(x=>!b.has(x)); console.log(d.join(","));

/*
Expected Output:

1,3
*/
