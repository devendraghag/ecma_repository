/*
Program: 06 - invalid
Difficulty: Medium
Feature: Date and Time
Edition: ES1+
Concept: invalid
What you will learn:
Use explicit UTC timestamps and distinguish local-time operations. Focus: invalid.
*/

console.log(Number.isNaN(new Date("invalid").getTime()));
/*
Expected Output:

true
*/
