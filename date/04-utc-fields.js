/*
Program: 04 - UTC fields
Difficulty: Medium
Feature: Date and Time
Edition: ES1+
Concept: UTC fields
What you will learn:
Use explicit UTC timestamps and distinguish local-time operations. Focus: UTC fields.
*/

const d = new Date("2026-01-02T03:04:05Z");
console.log(
    d.getUTCFullYear(),
    d.getUTCMonth(),
    d.getUTCDate(),
    d.getUTCHours()
);
/*
Expected Output:

2026 0 2 3
*/
