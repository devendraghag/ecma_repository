/*
Program: 02 - explicit resource management syntax
Difficulty: Easy
Feature: ECMAScript 2027 Finished Proposal Preview
Edition: ES2027 draft
Concept: explicit resource management syntax
What you will learn:
Identify newly finished proposals that should be added to the course beyond its ES2026 baseline. Feature detection keeps examples safe on older runtimes. Focus: explicit resource management syntax.
*/

console.log(
    typeof Symbol.dispose === "symbol"
        ? "dispose symbol available"
        : "SKIP: dispose unsupported"
);
/*
Expected Output:

SKIP: dispose unsupported
*/
