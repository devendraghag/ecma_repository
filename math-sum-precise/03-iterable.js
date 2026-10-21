/*
Program: 03 - iterable
Difficulty: Easy
Feature: Math sumPrecise
Edition: ES2026
Concept: iterable
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: iterable.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Math.sumPrecise(new Set([1, 2, 3])));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

6

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
