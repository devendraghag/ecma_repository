/*
Program: 02 - intersection
Difficulty: Easy
Feature: Native Set Operations
Edition: ES2025
Concept: intersection
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: intersection.
*/

if (typeof Set.prototype.union === "function") {
    console.log(
        [...new Set([1, 2, 3]).intersection(new Set([2, 3, 4]))].join(",")
    );
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

2,3

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
