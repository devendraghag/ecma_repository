/*
Program: 02 - lazy quantifier
Difficulty: Easy
Feature: Regular Expression Pattern Edge Cases
Edition: ES3+
Concept: lazy quantifier
What you will learn:
Use ordinary RegExp matching examples for negative lookahead, lazy quantifiers, backreferences, and the standard match/search methods. Focus: lazy quantifier.
*/

console.log("<a>one</a><a>two</a>".match(/<a>.*?<\/a>/)[0]);
/*
Expected Output:

<a>one</a>
*/
