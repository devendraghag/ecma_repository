/*
Program: 08 — release simulated resource
Difficulty: Hard
Feature: Promise.finally()
Concept: release simulated resource
What you will learn:
How to use Promise.finally() for this use case.
*/

let locked = true;
Promise.resolve()
    .finally(() => {
        locked = false;
    })
    .then(() => console.log(locked));

/*
Expected Output:

false
*/
