/*
Program: 07 - toSorted stable
Difficulty: Hard
Feature: Stable Sorting
Edition: ES2019
Concept: toSorted stable
What you will learn:
Preserve input order among records that compare equally. Focus: toSorted stable.
*/

const a = [
    { id: "A", k: 1 },
    { id: "B", k: 1 }
];
console.log(
    a
        .toSorted((a, b) => a.k - b.k)
        .map((x) => x.id)
        .join(",")
);
/*
Expected Output:

A,B
*/
