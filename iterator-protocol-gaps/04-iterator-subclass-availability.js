/*
Program: 04 - Iterator subclass availability
Difficulty: Medium
Feature: Iterator Protocol and Cleanup Gaps
Edition: ES2015–ES2025
Concept: Iterator subclass availability
What you will learn:
Demonstrate iterator closing and errors, iterator helper cleanup, and the abstract Iterator base class when available. Focus: Iterator subclass availability.
*/

console.log(
    typeof Iterator === "function"
        ? "Iterator base available"
        : "SKIP: Iterator base unsupported"
);
/*
Expected Output:

Iterator base available
*/
