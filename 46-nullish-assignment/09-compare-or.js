/*
Program: 09 — compare with ||= behavior
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Nullish Assignment ??=
Concept: compare with ||= behavior
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

let a=0,b=0; a ||= 5; b ??= 5; console.log(a,b);

/*
Expected Output:

5 0
*/
