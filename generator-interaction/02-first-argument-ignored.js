/*
Program: 02 - first argument ignored
Difficulty: Easy
Feature: Generator Interaction
Edition: ES2015
Concept: first argument ignored
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: first argument ignored.
*/

function* gen() {
    yield 1;
}
console.log(gen().next(99).value);
/*
Expected Output:

1
*/
