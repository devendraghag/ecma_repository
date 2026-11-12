/*
Program: 09 - locale conversions and timezone offset
Difficulty: Hard
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: locale conversions and timezone offset
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: locale conversions and timezone offset.
*/

const d = new Date(2024, 0, 15, 12);
console.log(
    d.toLocaleDateString("en-US").includes("2024"),
    typeof d.toLocaleTimeString("en-US"),
    Number.isInteger(d.getTimezoneOffset()),
    d.toUTCString().includes("GMT")
);
/*
Expected Output:

true string true true
*/
