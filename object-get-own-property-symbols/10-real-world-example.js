/*
Program: 10 - metadata extraction
Difficulty: Real-world / Interview
Feature: Object getOwnPropertySymbols
Edition: ES2015
Concept: metadata extraction
What you will learn:
Inspect own symbol keys without confusing them with string or inherited keys. Focus: metadata extraction.
*/

const key = Symbol("meta");
const x = { id: 1, [key]: "private" };
console.log(
    Object.getOwnPropertySymbols(x)
        .map((s) => x[s])
        .join(",")
);
/*
Expected Output:

private
*/
