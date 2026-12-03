/*
Program: 07 - elapsed
Difficulty: Hard
Feature: Date and Time
Edition: ES1+
Concept: elapsed
What you will learn:
Use explicit UTC timestamps and distinguish local-time operations. Focus: elapsed.
*/

console.log(
    new Date("2026-01-02T00:00:00Z") - new Date("2026-01-01T00:00:00Z")
);
/*
Expected Output:

86400000
*/
