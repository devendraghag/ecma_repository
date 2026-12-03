/*
Program: 08 — rest in destructuring
Difficulty: Hard
Feature: Destructuring Assignment
Concept: rest in destructuring
What you will learn:
How to use Destructuring Assignment for this specific use case.
*/

const { id, ...rest } = { id: 1, name: "A", role: "USER" };
console.log(id, rest.name, rest.role);

/*
Expected Output:

1 A USER
*/
