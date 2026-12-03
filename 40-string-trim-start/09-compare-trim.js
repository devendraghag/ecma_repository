/*
Program: 09 — compare trim behavior
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: String.trimStart()
Concept: compare trim behavior
What you will learn:
How to use String.trimStart() for this use case.
*/

const s="  x  "; console.log(JSON.stringify(s.trimStart()),JSON.stringify(s.trim()));

/*
Expected Output:

"x  " "x"
*/
