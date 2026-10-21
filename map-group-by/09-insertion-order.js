/*
Program: 09 - insertion order
Difficulty: Hard
Feature: Map groupBy
Edition: ES2024
Concept: insertion order
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: insertion order.
*/

if (typeof Map.groupBy === "function") {
    console.log([...Map.groupBy([3, 2, 1], (n) => n % 2).keys()].join(","));
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

1,0

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
