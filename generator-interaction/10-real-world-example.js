/*
Program: 10 - paged delegation
Difficulty: Real-world / Interview
Feature: Generator Interaction
Edition: ES2015
Concept: paged delegation
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: paged delegation.
*/

function* pages() {
    yield* ["A", "B"];
    yield* ["C"];
}
console.log([...pages()].join(","));
/*
Expected Output:

A,B,C
*/
