/*
Program: 02 - empty source
Difficulty: Easy
Feature: Iterator concat
Edition: ES2026
Concept: empty source
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: empty source.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    console.log(Iterator.concat([], [1], []).toArray().join(","));
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
