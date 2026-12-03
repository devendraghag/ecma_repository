/*
Program: 02 - object key
Difficulty: Easy
Feature: Map groupBy
Edition: ES2024
Concept: object key
What you will learn:
Group iterable values using keys of any type, preserving key identity. Focus: object key.
*/

if (typeof Map.groupBy === "function") {
    const key = {};
    const m = Map.groupBy([1, 2], () => key);
    console.log(m.get(key).length);
} else {
    console.log("SKIP: Map groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Map groupBy is not supported by this runtime
*/
