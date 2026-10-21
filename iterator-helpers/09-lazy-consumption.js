/*
Program: 09 - lazy consumption
Difficulty: Hard
Feature: Iterator Helpers
Edition: ES2025
Concept: lazy consumption
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: lazy consumption.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    let calls = 0;
    const it = Iterator.from([1, 2, 3]).map((n) => {
        calls++;
        return n * 2;
    });
    console.log(calls);
    console.log(it.take(1).toArray().join(","), calls);
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

0
2 1

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
