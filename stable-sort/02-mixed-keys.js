/*
Program: 02 - mixed keys
Difficulty: Easy
Feature: Stable Sorting
Edition: ES2019
Concept: mixed keys
What you will learn:
Preserve input order among records that compare equally. Focus: mixed keys.
*/

const a = [
    { id: "A", k: 2 },
    { id: "B", k: 1 },
    { id: "C", k: 2 }
];
console.log(
    a
        .sort((a, b) => a.k - b.k)
        .map((x) => x.id)
        .join(",")
);
/*
Expected Output:

B,A,C
*/
