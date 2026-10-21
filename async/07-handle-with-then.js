/*
Program: 07 — consumer uses then
Difficulty: Medium-Hard
Feature: async
Concept: consumer uses then
What you will learn:
How to use async for this specific use case.
*/

async function total() {
    return 100;
}
total().then((v) => console.log(v + 18));

/*
Expected Output:

118
*/
