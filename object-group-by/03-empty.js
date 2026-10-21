/*
Program: 03 - empty
Difficulty: Easy
Feature: Object groupBy
Edition: ES2024
Concept: empty
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: empty.
*/

if (typeof Object.groupBy === "function") {
    console.log(Object.keys(Object.groupBy([], (x) => x)).length);
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
