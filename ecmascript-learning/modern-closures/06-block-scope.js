/*
Program: 06 — closure over block-scoped value
Difficulty: Medium
Feature: Closures with Modern ES Syntax
Concept: closure over block-scoped value
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

let fn;
{
    const secret = "x";
    fn = () => secret;
}
console.log(fn());

/*
Expected Output:

x
*/
