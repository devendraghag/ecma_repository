/*
Program: 10 - financial cancellation
Difficulty: Real-world / Interview
Feature: Math sumPrecise
Edition: ES2026
Concept: financial cancellation
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: financial cancellation.
*/

if (typeof Math.sumPrecise === "function") {
    const adjustments = [1e20, 10, 20, -1e20];
    console.log(Math.sumPrecise(adjustments));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

30

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
