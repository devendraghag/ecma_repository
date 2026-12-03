/*
Program: 03 - UTC getters
Difficulty: Easy
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: UTC getters
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: UTC getters.
*/

const d = new Date("2024-01-15T12:34:56.789Z");
console.log(
    d.getUTCDate(),
    d.getUTCDay(),
    d.getUTCFullYear(),
    d.getUTCHours(),
    d.getUTCMonth(),
    d.getUTCMinutes(),
    d.getUTCSeconds(),
    d.getUTCMilliseconds()
);
/*
Expected Output:

15 1 2024 12 0 34 56 789
*/
