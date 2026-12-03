/*
Program: 08 — replace record
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.toSpliced()
Concept: replace record
What you will learn:
How to use Array.toSpliced() for this use case.
*/

const a=[{id:1},{id:2}]; const b=a.toSpliced(1,1,{id:20}); console.log(b[1].id);

/*
Expected Output:

20
*/
