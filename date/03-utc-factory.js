/*
Program: 03 - UTC factory
Difficulty: Easy
Feature: Date and Time
Edition: ES1+
Concept: UTC factory
What you will learn:
Use explicit UTC timestamps and distinguish local-time operations. Focus: UTC factory.
*/

console.log(new Date(Date.UTC(2026, 0, 1)).toISOString());
/*
Expected Output:

2026-01-01T00:00:00.000Z
*/
