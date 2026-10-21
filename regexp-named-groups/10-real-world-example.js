/*
Program: 10 - invoice parsing
Difficulty: Real-world / Interview
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: invoice parsing
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: invoice parsing.
*/

const m = /^INV-(?<year>\d{4})-(?<id>\d+)$/.exec("INV-2026-42");
console.log(m.groups.year + ":" + m.groups.id);
/*
Expected Output:

2026:42
*/
