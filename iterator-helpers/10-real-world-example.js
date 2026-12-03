/*
Program: 10 - bounded pipeline
Difficulty: Real-world / Interview
Feature: Iterator Helpers
Edition: ES2025
Concept: bounded pipeline
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: bounded pipeline.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    const total = Iterator.from([10, 20, 30, 40])
        .filter((n) => n >= 20)
        .take(2)
        .reduce((a, b) => a + b, 0);
    console.log(total);
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

50

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
