/*
Program: 09 — permission flag
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Binary Literals
Concept: permission flag
What you will learn:
How to use Binary Literals for this use case.
*/

const READ=0b001,WRITE=0b010; const user=READ|WRITE; console.log((user&WRITE)!==0);

/*
Expected Output:

true
*/
