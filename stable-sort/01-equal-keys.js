/*
Program: 01 - equal keys
Difficulty: Easy
Feature: Stable Sorting
Edition: ES2019
Concept: equal keys
What you will learn:
Preserve input order among records that compare equally. Focus: equal keys.
*/

const a = [
    { id: "A", k: 1 },
    { id: "B", k: 1 }
];
console.log(
    a
        .sort((a, b) => a.k - b.k)
        .map((x) => x.id)
        .join(",")
);
/*
Expected Output:

A,B
*/
