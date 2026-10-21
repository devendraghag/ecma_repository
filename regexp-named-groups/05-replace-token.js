/*
Program: 05 - replace token
Difficulty: Medium
Feature: RegExp Named Capture Groups
Edition: ES2018
Concept: replace token
What you will learn:
Read named groups and use named backreferences or replacement tokens. Focus: replace token.
*/

console.log(
    "Asha Ghag".replace(/(?<first>\w+) (?<last>\w+)/, "$<last>, $<first>")
);
/*
Expected Output:

Ghag, Asha
*/
