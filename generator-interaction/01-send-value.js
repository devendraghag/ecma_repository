/*
Program: 01 - send value
Difficulty: Easy
Feature: Generator Interaction
Edition: ES2015
Concept: send value
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: send value.
*/

function* gen() {
    const n = yield "ready";
    return n * 2;
}
const it = gen();
console.log(it.next().value, it.next(5).value);
/*
Expected Output:

ready 10
*/
