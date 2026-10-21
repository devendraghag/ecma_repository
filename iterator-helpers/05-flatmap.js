/*
Program: 05 - flatMap
Difficulty: Medium
Feature: Iterator Helpers
Edition: ES2025
Concept: flatMap
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: flatMap.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(
        Iterator.from([1, 2])
            .flatMap((n) => [n, n * 10])
            .toArray()
            .join(",")
    );
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

1,10,2,20

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
