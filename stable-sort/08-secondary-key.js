/*
Program: 08 - secondary key
Difficulty: Hard
Feature: Stable Sorting
Edition: ES2019
Concept: secondary key
What you will learn:
Preserve input order among records that compare equally. Focus: secondary key.
*/

const a = [
    { a: 1, b: 2 },
    { a: 1, b: 1 }
];
console.log(
    a
        .sort((x, y) => x.a - y.a || x.b - y.b)
        .map((x) => x.b)
        .join(",")
);
/*
Expected Output:

1,2
*/
