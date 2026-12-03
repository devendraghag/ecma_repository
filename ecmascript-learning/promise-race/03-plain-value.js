/*
Program: 03 — plain values settle immediately
Difficulty: Easy
Feature: Promise.race()
Concept: plain values settle immediately
What you will learn:
How to use Promise.race() for this use case.
*/

Promise.race([42, Promise.resolve(7)]).then(console.log);

/*
Expected Output:

42
*/
