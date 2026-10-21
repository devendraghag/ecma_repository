/*
Program: 04 - empty
Difficulty: Medium
Feature: Map groupBy
Edition: ES2024
Concept: empty
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: empty.
*/

if (typeof Map.groupBy === "function") {
    console.log(Map.groupBy([], (x) => x).size);
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
