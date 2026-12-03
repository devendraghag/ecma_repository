#!/usr/bin/env node
/*
Program: 10 - CLI-style calculation
Difficulty: Real-world / Interview
Feature: Hashbang Scripts
Edition: ES2023
Concept: CLI-style calculation
What you will learn:
Put an interpreter directive on the first line of an executable script. Focus: CLI-style calculation.
*/

const values = [10, 20, 30];
console.log("TOTAL:" + values.reduce((a, b) => a + b, 0));
/*
Expected Output:

TOTAL:60
*/
