/*
Program: 02 — first settlement can reject
Difficulty: Easy
Feature: Promise.race()
Concept: first settlement can reject
What you will learn:
How to use Promise.race() for this use case.
*/

Promise.race([
    Promise.reject(new Error("fail")),
    new Promise((r) => setTimeout(() => r("ok"), 10))
]).catch((e) => console.log(e.message));

/*
Expected Output:

fail
*/
