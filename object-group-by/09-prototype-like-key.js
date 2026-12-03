/*
Program: 09 - prototype-like key
Difficulty: Hard
Feature: Object groupBy
Edition: ES2024
Concept: prototype-like key
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: prototype-like key.
*/

if (typeof Object.groupBy === "function") {
    const groups = Object.groupBy([1], () => "__proto__");
    console.log(groups["__proto__"][0]);
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
