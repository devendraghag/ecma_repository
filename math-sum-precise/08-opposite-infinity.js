/*
Program: 08 - opposite infinity
Difficulty: Hard
Feature: Math sumPrecise
Edition: ES2026
Concept: opposite infinity
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: opposite infinity.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Number.isNaN(Math.sumPrecise([Infinity, -Infinity])));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
