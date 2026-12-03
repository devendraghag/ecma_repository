/*
Program: 08 - date
Difficulty: Hard
Feature: JSON parse
Edition: ES5
Concept: date
What you will learn:
Parse structured data and transform or delete values with a reviver. Focus: date.
*/

const x = JSON.parse('{"date":"2026-01-01T00:00:00Z"}', (k, v) =>
    k === "date" ? new Date(v) : v
);
console.log(x.date.toISOString());
/*
Expected Output:

2026-01-01T00:00:00.000Z
*/
