/*
Program: 06 - reduce
Difficulty: Medium
Feature: Iterator Helpers
Edition: ES2025
Concept: reduce
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: reduce.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(Iterator.from([1, 2, 3]).reduce((a, b) => a + b, 0));
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

6

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
