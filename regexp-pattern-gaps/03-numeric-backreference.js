/*
Program: 03 - numeric backreference
Difficulty: Easy
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: numeric backreference
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: numeric backreference.
*/

console.log("word word".match(/\b(\w+)\s+\1\b/)[0]);
/*
Expected Output:

word word
*/
