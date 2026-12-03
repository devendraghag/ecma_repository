#!/usr/bin/env node
/*
Program: 04 - script path
Difficulty: Medium
Feature: Hashbang Scripts
Edition: ES2023
Concept: script path
What you will learn:
Put an interpreter directive on the first line of an executable script. Focus: script path.
*/

console.log(process.argv[1].endsWith(".js"));
/*
Expected Output:

true
*/
