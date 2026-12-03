/*
Program: 08 - symbol key
Difficulty: Hard
Feature: Object groupBy
Edition: ES2024
Concept: symbol key
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: symbol key.
*/

if (typeof Object.groupBy === "function") {
    const key = Symbol("group");
    const groups = Object.groupBy([1, 2], () => key);
    console.log(groups[key].length);
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
