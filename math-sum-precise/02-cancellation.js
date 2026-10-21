/*
Program: 02 - cancellation
Difficulty: Easy
Feature: Math sumPrecise
Edition: ES2026
Concept: cancellation
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: cancellation.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Math.sumPrecise([1e20, 1, -1e20]));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

1

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
