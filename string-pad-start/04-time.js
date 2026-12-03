/*
Program: 04 — time formatting
Difficulty: Medium
Feature: String.padStart()
Concept: time formatting
What you will learn:
How to use String.padStart() for this use case.
*/

const h = 7,
    m = 5;
console.log(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);

/*
Expected Output:

07:05
*/
