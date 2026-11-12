/*
Program: 10 - constructor rollover and offset parsing
Difficulty: Real-world / Interview
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: constructor rollover and offset parsing
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: constructor rollover and offset parsing.
*/

const rollover = new Date(2024, 12, 1);
const offset = new Date("2024-01-01T00:00:00+05:30");
console.log(
    rollover.getFullYear(),
    rollover.getMonth(),
    rollover.getDate(),
    offset.toISOString()
);
/*
Expected Output:

2025 0 1 2023-12-31T18:30:00.000Z
*/
