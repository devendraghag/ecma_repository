/*
Program: 03 - identity
Difficulty: Easy
Feature: Map groupBy
Edition: ES2024
Concept: identity
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: identity.
*/

if (typeof Map.groupBy === "function") {
    const a = {},
        b = {};
    const m = Map.groupBy([a, b], (x) => x);
    console.log(m.size);
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
