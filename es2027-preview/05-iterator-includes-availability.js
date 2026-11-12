/*
Program: 05 - iterator includes availability
Difficulty: Medium
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: iterator includes availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: iterator includes availability.
*/

console.log(
    typeof Iterator === "function" &&
        typeof Iterator.prototype.includes === "function"
        ? "includes available"
        : "SKIP: iterator includes unsupported"
);
/*
Expected Output:

SKIP: iterator includes unsupported
*/
