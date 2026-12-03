/*
Program: 05 - throw uncaught
Difficulty: Medium
Feature: Generator Interaction
Edition: ES2015
Concept: throw uncaught
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: throw uncaught.
*/

function* gen() {
    yield 1;
}
const it = gen();
it.next();
try {
    it.throw(new Error("bad"));
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

bad
*/
