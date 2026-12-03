/*
Program: 09 — nested constant shadowing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: const
Concept: nested constant shadowing
What you will learn:
How to use const for this specific use case.
*/

const mode = "prod";
{
    const mode = "test";
    console.log(mode);
}
console.log(mode);

/*
Expected Output:

test
prod
*/
