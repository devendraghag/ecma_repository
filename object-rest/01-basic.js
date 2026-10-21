/*
Program: 01 — collect remaining properties
Difficulty: Easy
Feature: Object Rest
Concept: collect remaining properties
What you will learn:
How to use Object Rest for this use case.
*/

const { id, ...rest } = { id: 1, name: "A", role: "USER" };
console.log(id, rest.name, rest.role);

/*
Expected Output:

1 A USER
*/
