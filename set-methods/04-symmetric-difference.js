/*
Program: 04 - symmetric difference
Difficulty: Medium
Feature: Native Set Operations
Edition: ES2025
Concept: symmetric difference
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: symmetric difference.
*/

if (typeof Set.prototype.union === "function") {
    console.log(
        [...new Set([1, 2]).symmetricDifference(new Set([2, 3]))].join(",")
    );
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

1,3

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
