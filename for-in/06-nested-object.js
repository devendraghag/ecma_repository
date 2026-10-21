/*
Program: 06 — nested object keys
Difficulty: Medium
Feature: for...in
Concept: nested object keys
What you will learn:
How to use for...in for this specific use case.
*/

const config = { db: { host: "localhost" }, mode: "dev" };
for (const key in config) console.log(key);

/*
Expected Output:

db
mode
*/
