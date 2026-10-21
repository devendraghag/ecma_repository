/*
Program: 01 - basic
Difficulty: Easy
Feature: Math sumPrecise
Edition: ES2026
Concept: basic
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: basic.
*/

if (typeof Math.sumPrecise === "function") {
    console.log(Math.sumPrecise([1, 2, 3]));
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

6

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
