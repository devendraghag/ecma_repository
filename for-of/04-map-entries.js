/*
Program: 04 — Map entries
Difficulty: Medium
Feature: for...of
Concept: Map entries
What you will learn:
How to use for...of for this specific use case.
*/

for (const entry of new Map([
    ["a", 1],
    ["b", 2]
]))
    console.log(entry.join(":"));

/*
Expected Output:

a:1
b:2
*/
