#!/usr/bin/env node
/*
Program: 06 - explicit exit status
Difficulty: Medium
Feature: Hashbang Scripts
Edition: ES2023
Concept: explicit exit status
What you will learn:
Put an interpreter directive on the first line of an executable script. Focus: explicit exit status.
*/

process.exitCode = 0;
console.log("OK");
/*
Expected Output:

OK
*/
