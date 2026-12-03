/*
Program: 06 - delegate array
Difficulty: Medium
Feature: Generator Interaction
Edition: ES2015
Concept: delegate array
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: delegate array.
*/

function* gen() {
    yield* [1, 2];
}
console.log([...gen()].join(","));
/*
Expected Output:

1,2
*/
