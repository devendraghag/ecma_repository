/*
Program: 01 - from map
Difficulty: Easy
Feature: Iterator Helpers
Edition: ES2025
Concept: from map
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: from map.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    console.log(
        Iterator.from([1, 2, 3])
            .map((n) => n * 2)
            .toArray()
            .join(",")
    );
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

2,4,6

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
