/*
Program: 09 — RangeError on invalid index
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.with()
Concept: RangeError on invalid index
What you will learn:
How to use Array.with() for this use case.
*/

try{[1,2].with(5,9);}catch(e){console.log(e.name);}

/*
Expected Output:

RangeError
*/
