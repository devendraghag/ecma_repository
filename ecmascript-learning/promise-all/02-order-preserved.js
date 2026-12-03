/*
Program: 02 — results keep input order
Difficulty: Easy
Feature: Promise.all()
Concept: results keep input order
What you will learn:
How to use Promise.all() for this use case.
*/

const slow = new Promise((r) => setTimeout(() => r("slow"), 10));
const fast = Promise.resolve("fast");
Promise.all([slow, fast]).then((v) => console.log(v.join(",")));

/*
Expected Output:

slow,fast
*/
