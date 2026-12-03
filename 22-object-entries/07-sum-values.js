/*
Program: 07 — aggregate entries
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Object.entries()
Concept: aggregate entries
What you will learn:
How to use Object.entries() for this specific use case.
*/

const total=Object.entries({x:10,y:20}).reduce((s,[,v])=>s+v,0); console.log(total);

/*
Expected Output:

30
*/
