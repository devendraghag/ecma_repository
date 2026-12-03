/*
Program: 07 - forEach
Difficulty: Hard
Feature: Iterator Helpers
Edition: ES2025
Concept: forEach
What you will learn:
Build lazy synchronous pipelines and consume them with terminal iterator methods. Focus: forEach.
*/

if (typeof Iterator === "function" && typeof Iterator.from === "function") {
    const out = [];
    Iterator.from([1, 2]).forEach((n, i) => out.push(i + ":" + n));
    console.log(out.join(","));
} else {
    console.log("SKIP: Iterator Helpers is not supported by this runtime");
}
/*
Expected Output (when supported):

0:1,1:2

Unsupported runtime output:
SKIP: Iterator Helpers is not supported by this runtime
*/
