/*
Program: 01 - two arrays
Difficulty: Easy
Feature: Iterator concat
Edition: ES2026
Concept: two arrays
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: two arrays.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    console.log(Iterator.concat([1, 2], [3]).toArray().join(","));
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
