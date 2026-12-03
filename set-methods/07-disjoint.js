/*
Program: 07 - disjoint
Difficulty: Hard
Feature: Native Set Operations
Edition: ES2025
Concept: disjoint
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: disjoint.
*/

if (typeof Set.prototype.union === "function") {
    console.log(new Set([1]).isDisjointFrom(new Set([2])));
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

true

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
