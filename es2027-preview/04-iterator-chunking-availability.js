/*
Program: 04 - iterator chunking availability
Difficulty: Medium
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: iterator chunking availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: iterator chunking availability.
*/

console.log(
    typeof Iterator === "function" &&
        typeof Iterator.prototype.chunks === "function"
        ? "chunks available"
        : "SKIP: iterator chunking unsupported"
);
/*
Expected Output:

SKIP: iterator chunking unsupported
*/
