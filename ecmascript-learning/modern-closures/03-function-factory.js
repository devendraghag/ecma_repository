/*
Program: 03 — factory captures parameter
Difficulty: Easy
Feature: Closures with Modern ES Syntax
Concept: factory captures parameter
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

const multiplyBy = (f) => (n) => n * f;
console.log(multiplyBy(3)(4));

/*
Expected Output:

12
*/
