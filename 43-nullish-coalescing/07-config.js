/*
Program: 07 — configuration fallback
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Nullish Coalescing ??
Concept: configuration fallback
What you will learn:
How to use Nullish Coalescing ?? for this use case.
*/

const config={timeout:0}; console.log(config.timeout ?? 5000);

/*
Expected Output:

0
*/
