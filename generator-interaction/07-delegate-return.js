/*
Program: 07 - delegate return
Difficulty: Hard
Feature: Generator Interaction
Edition: ES2015
Concept: delegate return
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: delegate return.
*/

function* inner() {
    yield 1;
    return 7;
}
function* outer() {
    const n = yield* inner();
    yield n;
}
console.log([...outer()].join(","));
/*
Expected Output:

1,7
*/
