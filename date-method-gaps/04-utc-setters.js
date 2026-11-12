/*
Program: 04 - UTC setters
Difficulty: Medium
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: UTC setters
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: UTC setters.
*/

const d = new Date("2024-01-15T12:34:56.000Z");
d.setUTCFullYear(2025);
d.setUTCMonth(1);
d.setUTCDate(2);
d.setUTCHours(13);
d.setUTCMinutes(14);
d.setUTCSeconds(15);
d.setUTCMilliseconds(16);
console.log(d.toISOString());
/*
Expected Output:

2025-02-02T13:14:15.016Z
*/
