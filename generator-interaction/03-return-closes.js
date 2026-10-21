/*
Program: 03 - return closes
Difficulty: Easy
Feature: Generator Interaction
Edition: ES2015
Concept: return closes
What you will learn:
Send values, delegate iteration, close generators, and inject errors. Focus: return closes.
*/

function* gen() {
    yield 1;
    yield 2;
}
const it = gen();
it.next();
console.log(JSON.stringify(it.return(9)), it.next().done);
/*
Expected Output:

{"value":9,"done":true} true
*/
