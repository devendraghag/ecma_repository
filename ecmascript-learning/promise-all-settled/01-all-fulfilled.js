/*
Program: 01 — fulfilled result objects
Difficulty: Easy
Feature: Promise.allSettled()
Concept: fulfilled result objects
What you will learn:
How to use Promise.allSettled() for this use case.
*/

Promise.allSettled([Promise.resolve(1), Promise.resolve(2)]).then((r) =>
    console.log(r.map((x) => x.status).join(","))
);

/*
Expected Output:

fulfilled,fulfilled
*/
