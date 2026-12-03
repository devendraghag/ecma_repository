/*
Program: 06 - iterator join availability
Difficulty: Medium
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: iterator join availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: iterator join availability.
*/

console.log(
    typeof Iterator === "function" &&
        typeof Iterator.prototype.join === "function"
        ? "join available"
        : "SKIP: iterator join unsupported"
);
/*
Expected Output:

SKIP: iterator join unsupported
*/
