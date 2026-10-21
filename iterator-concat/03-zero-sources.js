/*
Program: 03 - zero sources
Difficulty: Easy
Feature: Iterator concat
Edition: ES2026
Concept: zero sources
What you will learn:
Lazily sequence multiple synchronous iterable sources without creating an intermediate array. Focus: zero sources.
*/

if (typeof Iterator === "function" && typeof Iterator.concat === "function") {
    console.log(Iterator.concat().toArray().length);
} else {
    console.log("SKIP: Iterator concat is not supported by this runtime");
}
/*
Expected Output (when supported):

0

Unsupported runtime output:
SKIP: Iterator concat is not supported by this runtime
*/
