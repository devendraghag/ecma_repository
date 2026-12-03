/*
Program: 07 - joint iteration availability
Difficulty: Hard
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: joint iteration availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: joint iteration availability.
*/

console.log(
    typeof Iterator === "function" && typeof Iterator.zip === "function"
        ? "joint iteration available"
        : "SKIP: joint iteration unsupported"
);
/*
Expected Output:

SKIP: joint iteration unsupported
*/
