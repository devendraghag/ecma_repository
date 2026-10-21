#!/usr/bin/env node
/*
Program: 03 - main script
Difficulty: Easy
Feature: Hashbang Scripts
Edition: ES2023
Concept: main script
What you will learn:
Put an interpreter directive on the first line of an executable script. Focus: main script.
*/

console.log(require.main === module);
/*
Expected Output:

true
*/
