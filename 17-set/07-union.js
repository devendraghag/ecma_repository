/*
Program: 07 — manual union
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Set
Concept: manual union
What you will learn:
How to use Set for this specific use case.
*/

const a=new Set([1,2]), b=new Set([2,3]); const union=new Set([...a,...b]); console.log([...union].join(","));

/*
Expected Output:

1,2,3
*/
