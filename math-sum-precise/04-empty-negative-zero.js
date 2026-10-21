/*
Program: 04 - empty negative zero
Difficulty: Medium
Feature: Math sumPrecise
Edition: ES2026
Concept: empty negative zero
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: empty negative zero.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Object.is(Math.sumPrecise([]), -0));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
