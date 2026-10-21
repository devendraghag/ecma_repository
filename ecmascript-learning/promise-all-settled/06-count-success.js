/*
Program: 06 — count successes
Difficulty: Medium
Feature: Promise.allSettled()
Concept: count successes
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([
    Promise.resolve(1),
    Promise.reject("x"),
    Promise.resolve(2)
]).then((r) => console.log(r.filter((x) => x.status === "fulfilled").length));

/*
Expected Output:

2
*/
