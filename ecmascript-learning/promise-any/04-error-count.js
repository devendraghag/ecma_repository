/*
Program: 04 — AggregateError contains reasons
Difficulty: Medium
Feature: Promise.any()
Concept: AggregateError contains reasons
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([Promise.reject("a"), Promise.reject("b")]).catch((e) =>
    console.log(e.errors.length)
);

/*
Expected Output:

2
*/
