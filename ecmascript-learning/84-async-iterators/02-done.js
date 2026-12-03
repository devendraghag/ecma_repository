/*
Program: 02 — async iterator done result
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Async Iterators
Concept: async iterator done result
What you will learn:
How to use Async Iterators for this use case.
*/

const it={async next(){return {done:true};}}; it.next().then(r=>console.log(r.done));

/*
Expected Output:

true
*/
