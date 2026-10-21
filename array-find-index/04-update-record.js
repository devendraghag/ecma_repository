/*
Program: 04 — update using located index
Difficulty: Medium
Feature: Array.findIndex()
Concept: update using located index
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" }
];
const i = users.findIndex((u) => u.id === 2);
users[i] = { ...users[i], name: "Bee" };
console.log(users[i].name);

/*
Expected Output:

Bee
*/
