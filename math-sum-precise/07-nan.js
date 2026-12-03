/*
Program: 07 - NaN
Difficulty: Hard
Feature: Math sumPrecise
Edition: ES2026
Concept: NaN
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: NaN.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Number.isNaN(Math.sumPrecise([1, NaN])));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
