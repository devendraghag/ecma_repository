/*
Program: 08 - legacy proto accessor
Difficulty: Hard
Feature: Legacy ECMAScript Compatibility Features
Edition: ES1–Annex B
Concept: legacy proto accessor
What you will learn:
Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples. Focus: legacy proto accessor.
*/

const x = {};
x.__proto__ = { id: 7 };
console.log(x.id);
/*
Expected Output:

7
*/
