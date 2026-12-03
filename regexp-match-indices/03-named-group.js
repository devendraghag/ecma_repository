/*
Program: 03 - named group
Difficulty: Easy
Feature: RegExp Match Indices
Edition: ES2022
Concept: named group
What you will learn:
Read start/end offsets for complete matches and capture groups with d. Focus: named group.
*/

console.log(JSON.stringify(/(?<id>\d+)/d.exec("ID42").indices.groups.id));
/*
Expected Output:

[2,4]
*/
