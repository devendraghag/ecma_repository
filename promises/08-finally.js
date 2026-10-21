/*
Program: 08 — cleanup with finally
Difficulty: Hard
Feature: Promises
Concept: cleanup with finally
What you will learn:
How to use Promises for this specific use case.
*/

Promise.resolve("data")
    .finally(() => console.log("cleanup"))
    .then((v) => console.log(v));

/*
Expected Output:

cleanup
data
*/
