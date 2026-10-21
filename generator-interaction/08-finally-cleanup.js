/*
Program: 08 - finally cleanup
Difficulty: Hard
Feature: Generator Interaction
Edition: ES2015
Concept: finally cleanup
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: finally cleanup.
*/

function* gen() {
    try {
        yield 1;
    } finally {
        console.log("cleanup");
    }
}
const it = gen();
it.next();
it.return();
/*
Expected Output:

cleanup
*/
