/*
Program: 03 - take
Difficulty: Easy
Feature: Iterator Helpers
Edition: ES2025
Concept: take
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: take.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(Iterator.from([1, 2, 3]).take(2).toArray().join(","));
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
