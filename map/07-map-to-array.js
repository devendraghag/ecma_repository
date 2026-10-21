/*
Program: 07 — convert entries
Difficulty: Medium-Hard
Feature: Map
Concept: convert entries
What you will learn:
How to use Map for this specific use case.
*/

const map = new Map([
    ["a", 1],
    ["b", 2]
]);
console.log([...map.keys()].join(","));

/*
Expected Output:

a,b
*/
