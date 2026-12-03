/*
Program: 10 - metadata names
Difficulty: Real-world / Interview
Feature: Symbol description
Edition: ES2019
Concept: metadata names
What you will learn:
Read optional descriptive labels without treating them as symbol identity. Focus: metadata names.
*/

const x = { [Symbol("trace")]: 1, [Symbol("audit")]: 2 };
console.log(
    Object.getOwnPropertySymbols(x)
        .map((s) => s.description)
        .join(",")
);
/*
Expected Output:

trace,audit
*/
