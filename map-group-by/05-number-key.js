/*
Program: 05 - number key
Difficulty: Medium
Feature: Map groupBy
Edition: ES2024
Concept: number key
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: number key.
*/

if (typeof Map.groupBy === "function") {
    const m = Map.groupBy([1, 2], () => 7);
    console.log(m.has(7), m.has("7"));
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

true false

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
