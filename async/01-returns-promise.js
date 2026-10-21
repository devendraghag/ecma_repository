/*
Program: 01 — async returns Promise
Difficulty: Easy
Feature: async
Concept: async returns Promise
What you will learn:
How to use async for this specific use case.
*/

async function value() {
    return 7;
}
value().then((v) => console.log(v));

/*
Expected Output:

7
*/
