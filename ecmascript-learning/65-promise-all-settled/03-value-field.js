/*
Program: 03 — read fulfilled value
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Promise.allSettled()
Concept: read fulfilled value
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([Promise.resolve(5)]).then(r=>console.log(r[0].value));

/*
Expected Output:

5
*/
