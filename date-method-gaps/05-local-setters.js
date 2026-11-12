/*
Program: 05 - local setters
Difficulty: Medium
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: local setters
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: local setters.
*/

const d = new Date(2024, 0, 15, 12);
d.setFullYear(2025);
d.setMonth(1);
d.setDate(2);
console.log(d.getFullYear(), d.getMonth(), d.getDate());
/*
Expected Output:

2025 1 2
*/
