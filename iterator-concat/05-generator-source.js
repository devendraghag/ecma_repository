/*
Program: 05 - generator source
Difficulty: Medium
Feature: Iterator concat
Edition: ES2026
Concept: generator source
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: generator source.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    function* gen() {
        yield 1;
        yield 2;
    }
    console.log(Iterator.concat(gen(), [3]).toArray().join(","));
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
