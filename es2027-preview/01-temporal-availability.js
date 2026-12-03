/*
Program: 01 - Temporal availability
Difficulty: Easy
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: Temporal availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: Temporal availability.
*/

console.log(
    typeof Temporal === "object"
        ? "Temporal available"
        : "SKIP: Temporal unsupported"
);
/*
Expected Output:

SKIP: Temporal unsupported
*/
