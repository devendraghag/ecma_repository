/*
Program: 03 - Atomics pause availability
Difficulty: Easy
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: Atomics pause availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: Atomics pause availability.
*/

console.log(
    typeof Atomics.pause === "function"
        ? "pause available"
        : "SKIP: Atomics.pause unsupported"
);
/*
Expected Output:

SKIP: Atomics.pause unsupported
*/
