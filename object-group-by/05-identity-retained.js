/*
Program: 05 - identity retained
Difficulty: Medium
Feature: Object groupBy
Edition: ES2024
Concept: identity retained
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: identity retained.
*/

if (typeof Object.groupBy === "function") {
    const x = { id: 1 };
    console.log(Object.groupBy([x], () => "a").a[0] === x);
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
