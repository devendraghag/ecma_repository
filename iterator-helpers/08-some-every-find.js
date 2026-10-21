/*
Program: 08 - some every find
Difficulty: Hard
Feature: Iterator Helpers
Edition: ES2025
Concept: some every find
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: some every find.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(
        Iterator.from([1, 2]).some((n) => n === 2),
        Iterator.from([1, 2]).every((n) => n > 0),
        Iterator.from([1, 2]).find((n) => n > 1)
    );
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

true true 2

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
