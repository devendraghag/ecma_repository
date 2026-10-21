/*
Program: 03 — dynamic field
Difficulty: Easy
Feature: Computed Property Names
Concept: dynamic field
What you will learn:
How to use Computed Property Names for this use case.
*/

const field = "status";
const update = { [field]: "ACTIVE" };
console.log(update.status);

/*
Expected Output:

ACTIVE
*/
