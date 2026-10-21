/*
Program: 07 - iterable
Difficulty: Hard
Feature: Map groupBy
Edition: ES2024
Concept: iterable
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: iterable.
*/

if (typeof Map.groupBy === "function") {
    console.log(Map.groupBy(new Set([1, 2]), () => true).get(true).length);
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
