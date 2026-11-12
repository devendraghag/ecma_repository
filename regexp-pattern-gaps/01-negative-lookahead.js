/*
Program: 01 - negative lookahead
Difficulty: Easy
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: negative lookahead
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: negative lookahead.
*/

console.log(
    ["cat", "car", "dog"].filter((word) => /ca(?!r)/.test(word)).join(",")
);
/*
Expected Output:

cat
*/
