/*
Program: 09 — filter by suffix
Difficulty: Hard
Feature: String.endsWith()
Concept: filter by suffix
What you will learn:
How to use String.endsWith() for this use case.
*/

console.log(
    ["a.js", "b.txt", "c.js"].filter((x) => x.endsWith(".js")).join(",")
);

/*
Expected Output:

a.js,c.js
*/
