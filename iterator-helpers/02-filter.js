/*
Program: 02 - filter
Difficulty: Easy
Feature: Iterator Helpers
Edition: ES2025
Concept: filter
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: filter.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(
        Iterator.from([1, 2, 3, 4])
            .filter((n) => n % 2 === 0)
            .toArray()
            .join(",")
    );
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

2,4

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
