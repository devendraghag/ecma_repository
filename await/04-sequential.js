/*
Program: 04 — sequential awaits
Difficulty: Medium
Feature: await
Concept: sequential awaits
What you will learn:
How to use await for this specific use case.
*/

async function run() {
    const a = await Promise.resolve(2);
    const b = await Promise.resolve(a * 3);
    console.log(b);
}
run();

/*
Expected Output:

6
*/
