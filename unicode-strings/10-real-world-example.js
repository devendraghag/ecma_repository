/*
Program: 10 - normalized username
Difficulty: Real-world / Interview
Feature: Unicode Strings
Edition: ES2015
Concept: normalized username
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: normalized username.
*/

const stored = "é";
const input = "e\u0301";
console.log(stored.normalize("NFC") === input.normalize("NFC"));
/*
Expected Output:

true
*/
