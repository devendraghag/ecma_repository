/*
Program: 04 — dependent module initialization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Top-Level await
Concept: dependent module initialization
What you will learn:
How to use Top-Level await for this use case.
*/

const user = await Promise.resolve({ id: 2 });
const profile = await Promise.resolve({ userId: user.id, role: "ADMIN" });
console.log(`${profile.userId}:${profile.role}`);

/*
Expected Output:

2:ADMIN
*/
