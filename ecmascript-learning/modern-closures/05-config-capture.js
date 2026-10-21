/*
Program: 05 — capture configuration
Difficulty: Medium
Feature: Closures with Modern ES Syntax
Concept: capture configuration
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function prefixer(prefix) {
    return (value) => `${prefix}:${value}`;
}
console.log(prefixer("ID")(7));

/*
Expected Output:

ID:7
*/
