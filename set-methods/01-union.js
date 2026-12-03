/*
Program: 01 - union
Difficulty: Easy
Feature: Native Set Operations
Edition: ES2025
Concept: union
What you will learn:
Use native set algebra and relationship predicates rather than manual spread/filter equivalents. Focus: union.
*/

if (typeof Set.prototype.union === "function") {
    console.log([...new Set([1, 2]).union(new Set([2, 3]))].join(","));
} else {
    console.log("SKIP: Native Set Operations is not supported by this runtime");
}
/*
Expected Output (when supported):

1,2,3

Unsupported runtime output:
SKIP: Native Set Operations is not supported by this runtime
*/
