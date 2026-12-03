/*
Program: 09 — latest error index
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.findLastIndex()
Concept: latest error index
What you will learn:
How to use Array.findLastIndex() for this use case.
*/

const h=["OK","ERROR","OK","ERROR"]; console.log(h.findLastIndex(x=>x==="ERROR"));

/*
Expected Output:

3
*/
