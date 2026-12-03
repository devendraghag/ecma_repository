/*
Program: 06 — fallback providers
Difficulty: Medium
Feature: Promise.any()
Concept: fallback providers
What you will learn:
How to use Promise.any() for this use case.
*/

const bad = Promise.reject("offline");
const good = Promise.resolve("provider2");
Promise.any([bad, good]).then(console.log);

/*
Expected Output:

provider2
*/
