/*
Program: 03 — find object index
Difficulty: Easy
Feature: Array.findIndex()
Concept: find object index
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const users = [{ id: 1 }, { id: 2 }];
console.log(users.findIndex((u) => u.id === 2));

/*
Expected Output:

1
*/
