/*
Program: 05 - legacy date year methods
Difficulty: Medium
Feature: Legacy ECMAScript Compatibility Features
Edition: ES1–Annex B
Concept: legacy date year methods
What you will learn:
Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples. Focus: legacy date year methods.
*/

const d = new Date(2000, 0, 1);
const old = new Date(0);
old.setYear(100);
console.log(d.getYear(), old.getFullYear());
/*
Expected Output:

100 100
*/
