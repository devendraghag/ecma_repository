/*
Program: 07 — shadowing
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Block Scope
Concept: shadowing
What you will learn:
How to use Block Scope for this specific use case.
*/

const name = "outer";
{
    const name = "inner";
    console.log(name);
}
console.log(name);

/*
Expected Output:

inner
outer
*/
