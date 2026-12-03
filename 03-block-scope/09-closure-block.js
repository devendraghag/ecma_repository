/*
Program: 09 — closure captures block variable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Block Scope
Concept: closure captures block variable
What you will learn:
How to use Block Scope for this specific use case.
*/

let reader;
{
    const secret = 42;
    reader = () => secret;
}
console.log(reader());

/*
Expected Output:

42
*/
