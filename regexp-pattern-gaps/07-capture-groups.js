/*
Program: 07 - capture groups
Difficulty: Hard
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: capture groups
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: capture groups.
*/

const match = "2026-10".match(/(\d{4})-(\d{2})/);
console.log(match[1], match[2]);
/*
Expected Output:

2026 10
*/
