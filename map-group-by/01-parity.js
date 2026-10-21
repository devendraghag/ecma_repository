/*
Program: 01 - parity
Difficulty: Easy
Feature: Map groupBy
Edition: ES2024
Concept: parity
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: parity.
*/

if (typeof Map.groupBy === "function") {
    const m = Map.groupBy([1, 2, 3], (n) => n % 2);
    console.log(m.get(1).join(","));
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

1,3

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
