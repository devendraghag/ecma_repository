/*
Program: 07 - unicode
Difficulty: Hard
Feature: URI Encoding
Edition: ES3
Concept: unicode
What you will learn:
Encode complete URIs or individual components and decode malformed input safely. Focus: unicode.
*/

console.log(decodeURIComponent(encodeURIComponent("Mumbai ✓")));
/*
Expected Output:

Mumbai ✓
*/
