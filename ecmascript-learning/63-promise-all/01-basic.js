/*
Program: 01 — combine fulfilled Promises
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.all()
Concept: combine fulfilled Promises
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([Promise.resolve(1), Promise.resolve(2)]).then(v => console.log(v.join(",")));

/*
Expected Output:

1,2
*/
