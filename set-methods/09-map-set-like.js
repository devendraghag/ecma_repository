/*
Program: 09 - map set-like
Difficulty: Hard
Feature: Native Set Operations
Edition: ES2025
Concept: map set-like
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: map set-like.
*/

if (typeof Set.prototype.union === "function") {
    console.log(
        [...new Set([1, 2]).intersection(new Map([[2, "x"]]))].join(",")
    );
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

2

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
