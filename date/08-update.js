/*
Program: 08 - update
Difficulty: Hard
Feature: Date and Time
Edition: ES1+
Concept: update
What you will learn:
Use explicit UTC timestamps and distinguish local-time operations. Focus: update.
*/

const d = new Date("2026-01-01T00:00:00Z");
d.setUTCDate(d.getUTCDate() + 2);
console.log(d.toISOString());
/*
Expected Output:

2026-01-03T00:00:00.000Z
*/
