/*
Program: 03 - whole URI
Difficulty: Easy
Feature: URI Encoding
Edition: ES3
Concept: whole URI
What you will learn:
Encode complete URIs or individual components and decode malformed input safely. Focus: whole URI.
*/

console.log(encodeURI("https://example.com/a b?q=x"));
/*
Expected Output:

https://example.com/a%20b?q=x
*/
