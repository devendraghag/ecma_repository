/*
Program: 06 - NaN
Difficulty: Medium
Feature: Map groupBy
Edition: ES2024
Concept: NaN
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: NaN.
*/

if (typeof Map.groupBy === "function") {
    console.log(Map.groupBy([1, 2], () => NaN).get(NaN).length);
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
