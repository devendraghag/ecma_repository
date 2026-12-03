/*
Program: 06 - iterable
Difficulty: Medium
Feature: Object groupBy
Edition: ES2024
Concept: iterable
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: iterable.
*/

if (typeof Object.groupBy === "function") {
    console.log(JSON.stringify(Object.groupBy(new Set([1, 2]), () => "all")));
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

{"all":[1,2]}

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
