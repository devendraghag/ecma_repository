/*
Program: 04 - descending ties
Difficulty: Medium
Feature: Stable Sorting
Edition: ES2019
Concept: descending ties
What you will learn:
Preserve input order among records that compare equally. Focus: descending ties.
*/

const a = [
    { id: "A", k: 1 },
    { id: "B", k: 2 },
    { id: "C", k: 1 }
];
console.log(
    a
        .sort((a, b) => b.k - a.k)
        .map((x) => x.id)
        .join(",")
);
/*
Expected Output:

B,A,C
*/
