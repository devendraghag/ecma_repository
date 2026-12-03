/*
Program: 03 — mix plain values and Promises
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.all()
Concept: mix plain values and Promises
What you will learn:
How to use Promise.all() for this use case.
*/

Promise.all([1, Promise.resolve(2), 3]).then(v=>console.log(v.join(",")));

/*
Expected Output:

1,2,3
*/
