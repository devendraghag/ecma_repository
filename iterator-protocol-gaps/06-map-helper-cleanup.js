/*
Program: 06 - map helper cleanup
Difficulty: Medium
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: map helper cleanup
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: map helper cleanup.
*/

console.log(
    typeof Iterator === "function"
        ? Iterator.from([1, 2, 3])
              .map((n) => n * 2)
              .take(2)
              .toArray()
              .join(",")
        : "SKIP: Iterator helpers unsupported"
);
/*
Expected Output:

2,4
*/
