/*
Program: 04 - null prototype
Difficulty: Medium
Feature: Object groupBy
Edition: ES2024
Concept: null prototype
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: null prototype.
*/

if (typeof Object.groupBy === "function") {
    console.log(Object.getPrototypeOf(Object.groupBy([1], () => "a")));
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

null

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
