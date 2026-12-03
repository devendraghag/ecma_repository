/*
Program: 07 — lazy initialization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Nullish Assignment ??=
Concept: lazy initialization
What you will learn:
How to use Nullish Assignment ??= for this use case.
*/

let cache; cache ??= new Map(); console.log(cache instanceof Map);

/*
Expected Output:

true
*/
