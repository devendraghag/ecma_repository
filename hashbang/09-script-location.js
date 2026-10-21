#!/usr/bin/env node
/*
Program: 09 - script location
Difficulty: Hard
Feature: Hashbang Scripts
Edition: ES2023
Concept: script location
What you will learn:
Put an interpreter directive on the first line of an executable script. Focus: script location.
*/

console.log(__filename.endsWith(".js"));
/*
Expected Output:

true
*/
