/*
Program: 09 — API-style fallback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Nullish Coalescing ??
Concept: API-style fallback
What you will learn:
How to use Nullish Coalescing ?? for this use case.
*/

const response={count:null}; console.log(response.count ?? 0);

/*
Expected Output:

0
*/
