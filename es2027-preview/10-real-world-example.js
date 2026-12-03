/*
Program: 10 - feature detection pattern
Difficulty: Real-world / Interview
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: feature detection pattern
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: feature detection pattern.
*/

const available = typeof Temporal === "object";
console.log(available ? "run Temporal example" : "skip Temporal example");
/*
Expected Output:

skip Temporal example
*/
