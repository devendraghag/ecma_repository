/*
Program: 09 - nonnumber rejected
Difficulty: Hard
Feature: Math sumPrecise
Edition: ES2026
Concept: nonnumber rejected
What you will learn:
Sum iterable numbers while minimizing intermediate floating-point precision loss. Focus: nonnumber rejected.
*/

if (typeof Math.sumPrecise === "function") {
    try {
        Math.sumPrecise([1, "2"]);
    } catch (e) {
        console.log(e.name);
    }
} else {
    console.log("SKIP: Math sumPrecise is not supported by this runtime");
}
/*
Expected Output (when supported):

TypeError

Unsupported runtime output:
SKIP: Math sumPrecise is not supported by this runtime
*/
