/*
Program: 04 - set source
Difficulty: Medium
Feature: Iterator concat
Edition: ES2026
Concept: set source
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: set source.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    console.log(
        Iterator.concat(new Set([1, 2]), [3])
            .toArray()
            .join(",")
    );
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
