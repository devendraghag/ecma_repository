/*
Program: 09 - break cleanup
Difficulty: Hard
Feature: Generator Interaction
Edition: ES2015
Concept: break cleanup
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: break cleanup.
*/

function* gen() {
    try {
        yield 1;
        yield 2;
    } finally {
        console.log("closed");
    }
}
for (const n of gen()) {
    console.log(n);
    break;
}
/*
Expected Output:

1
closed
*/
