/*
Program: 09 — nested expressions
Difficulty: Hard
Feature: Template Literals
Concept: nested expressions
What you will learn:
How to use Template Literals for this specific use case.
*/

const items = [10, 20, 30];
console.log(`Average: ${items.reduce((a, b) => a + b, 0) / items.length}`);

/*
Expected Output:

Average: 20
*/
