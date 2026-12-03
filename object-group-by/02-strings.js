/*
Program: 02 - strings
Difficulty: Easy
Feature: Object groupBy
Edition: ES2024
Concept: strings
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: strings.
*/

if (typeof Object.groupBy === "function") {
    console.log(
        JSON.stringify(Object.groupBy(["a", "bb", "c"], (s) => s.length))
    );
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

{"1":["a","c"],"2":["bb"]}

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
