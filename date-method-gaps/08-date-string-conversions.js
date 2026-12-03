/*
Program: 08 - date string conversions
Difficulty: Hard
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: date string conversions
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: date string conversions.
*/

const d = new Date(2024, 0, 15, 12);
console.log(
    d.toDateString().includes("2024"),
    d.toString().includes("2024"),
    d.toTimeString().includes(":")
);
/*
Expected Output:

true true true
*/
