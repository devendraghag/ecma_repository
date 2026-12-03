/*
Program: 05 — object property assignment
Difficulty: Medium
Feature: Logical AND Assignment &&=
Concept: object property assignment
What you will learn:
How to use Logical AND Assignment &&= for this use case.
*/

const user = { active: true };
user.active &&= false;
console.log(user.active);

/*
Expected Output:

false
*/
