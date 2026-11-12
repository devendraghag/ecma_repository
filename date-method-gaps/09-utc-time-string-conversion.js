/*
Program: 09 - UTC time string conversion
Difficulty: Hard
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: UTC time string conversion
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: UTC time string conversion.
*/

const d = new Date("2024-01-15T12:34:56.000Z");
console.log(d.toUTCString().slice(17, 25), d.toISOString());
/*
Expected Output:

12:34:56 2024-01-15T12:34:56.000Z
*/
