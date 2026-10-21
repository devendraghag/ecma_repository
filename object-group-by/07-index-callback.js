/*
Program: 07 - index callback
Difficulty: Hard
Feature: Object groupBy
Edition: ES2024
Concept: index callback
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: index callback.
*/

if (typeof Object.groupBy === "function") {
    console.log(
        JSON.stringify(Object.groupBy(["a", "b", "c"], (v, i) => i % 2))
    );
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

{"0":["a","c"],"1":["b"]}

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
