/*
Program: 04 - throw caught
Difficulty: Medium
Feature: Generator Interaction
Edition: ES2015
Concept: throw caught
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: throw caught.
*/

function* gen() {
    try {
        yield 1;
    } catch (e) {
        yield e.message;
    }
}
const it = gen();
it.next();
console.log(it.throw(new Error("bad")).value);
/*
Expected Output:

bad
*/
