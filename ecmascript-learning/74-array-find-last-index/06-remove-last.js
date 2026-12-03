/*
Program: 06 — remove last matching item
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Array.findLastIndex()
Concept: remove last matching item
What you will learn:
How to use Array.findLastIndex() for this use case.
*/

const a=[1,2,1]; const i=a.findLastIndex(x=>x===1); a.splice(i,1); console.log(a.join(","));

/*
Expected Output:

1,2
*/
