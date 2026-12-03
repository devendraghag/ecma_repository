/*
Program: 01 - parity
Difficulty: Easy
Feature: Object groupBy
Edition: ES2024
Concept: parity
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: parity.
*/

if (typeof Object.groupBy === "function") {
    console.log(
        JSON.stringify(
            Object.groupBy([1, 2, 3], (n) => (n % 2 ? "odd" : "even"))
        )
    );
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

{"odd":[1,3],"even":[2]}

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
