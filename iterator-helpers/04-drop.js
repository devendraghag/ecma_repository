/*
Program: 04 - drop
Difficulty: Medium
Feature: Iterator Helpers
Edition: ES2025
Concept: drop
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: drop.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(Iterator.from([1, 2, 3]).drop(1).toArray().join(","));
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

2,3

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
