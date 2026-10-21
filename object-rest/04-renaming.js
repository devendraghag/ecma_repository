/*
Program: 04 — rename and rest
Difficulty: Medium
Feature: Object Rest
Concept: rename and rest
What you will learn:
How to use Object Rest for this use case.
*/

const { name: userName, ...rest } = { name: "A", role: "ADMIN" };
console.log(userName, rest.role);

/*
Expected Output:

A ADMIN
*/
