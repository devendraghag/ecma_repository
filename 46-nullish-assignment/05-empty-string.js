/*
Program: 05 — empty string preserved
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Nullish Assignment ??=
Concept: empty string preserved
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

let x=""; x ??= "default"; console.log(JSON.stringify(x));

/*
Expected Output:

""
*/
