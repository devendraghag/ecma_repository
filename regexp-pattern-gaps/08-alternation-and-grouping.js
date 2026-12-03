/*
Program: 08 - alternation and grouping
Difficulty: Hard
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: alternation and grouping
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: alternation and grouping.
*/

console.log(["color", "colour"].map((word) => /colou?r/.test(word)).join(","));
/*
Expected Output:

true,true
*/
