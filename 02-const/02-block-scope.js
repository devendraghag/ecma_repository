/*
Program: 02 — block scope
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: const
Concept: block scope
What you will learn:
How to use const for this specific use case.
*/

const value = "outer";
{
    const value = "inner";
    console.log(value);
}
console.log(value);

/*
Expected Output:

inner
outer
*/
