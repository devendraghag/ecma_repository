/*
Program: 03 — array indexes as strings
Difficulty: Easy
Feature: for...in
Concept: array indexes as strings
What you will learn:
How to use for...in for this specific use case.
*/

const arr = ["A", "B"];
for (const key in arr) console.log(`${typeof key}:${key}`);

/*
Expected Output:

string:0
string:1
*/
