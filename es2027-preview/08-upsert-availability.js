/*
Program: 08 - upsert availability
Difficulty: Hard
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: upsert availability
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: upsert availability.
*/

console.log(
    typeof Map.prototype.getOrInsert === "function"
        ? "Map getOrInsert available"
        : "SKIP: upsert API unsupported"
);
/*
Expected Output:

SKIP: upsert API unsupported
*/
