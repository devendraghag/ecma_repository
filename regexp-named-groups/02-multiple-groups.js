/*
Program: 02 - multiple groups
Difficulty: Easy
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: multiple groups
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: multiple groups.
*/

const m = /(?<prefix>ORD)-(?<id>\d+)/.exec("ORD-42");
console.log(m.groups.prefix, m.groups.id);
/*
Expected Output:

ORD 42
*/
