/*
Program: 08 - invalid source
Difficulty: Hard
Feature: Iterator concat
Edition: ES2026
Concept: invalid source
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: invalid source.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    try {
        Iterator.concat(123);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

TypeError

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
