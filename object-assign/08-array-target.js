/*
Program: 08 — arrays are objects
Difficulty: Hard
Feature: Object.assign()
Concept: arrays are objects
What you will learn:
How to use Object.assign() for this specific use case.
*/

const target = [];
Object.assign(target, { 0: "A", 1: "B" });
console.log(target.join(","));

/*
Expected Output:

A,B
*/
