/*
Program: 03 — named callback
Difficulty: Easy
Feature: Callback Functions
Concept: named callback
What you will learn:
How to use Callback Functions for this use case.
*/

function greet(name, cb) {
    cb(name);
}
function print(n) {
    console.log(`Hi ${n}`);
}
greet("A", print);

/*
Expected Output:

Hi A
*/
