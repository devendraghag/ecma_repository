/*
Program: 02 - time getters
Difficulty: Easy
Feature: Date Method Coverage Gaps
Edition: ES1+
Concept: time getters
What you will learn:
Practice local and UTC Date getters, setters, conversion methods, and rollover behavior with deterministic examples. Focus: time getters.
*/

const d = new Date(2024, 0, 15, 12, 34, 56, 789);
console.log(d.getHours(), d.getMinutes(), d.getSeconds(), d.getMilliseconds());
/*
Expected Output:

12 34 56 789
*/
