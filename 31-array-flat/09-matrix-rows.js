/*
Program: 09 — flatten matrix one level
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.flat()
Concept: flatten matrix one level
What you will learn:
How to use Array.flat() for this specific use case.
*/

const matrix=[[1,2],[3,4]]; console.log(matrix.flat().reduce((a,b)=>a+b,0));

/*
Expected Output:

10
*/
