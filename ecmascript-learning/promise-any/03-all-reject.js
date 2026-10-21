/*
Program: 03 — AggregateError when all reject
Difficulty: Easy
Feature: Promise.any()
Concept: AggregateError when all reject
What you will learn:
How to use Promise.any() for this use case.
*/

Promise.any([Promise.reject("a"), Promise.reject("b")]).catch((e) =>
    console.log(e instanceof AggregateError)
);

/*
Expected Output:

true
*/
