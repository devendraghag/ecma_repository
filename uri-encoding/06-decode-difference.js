/*
Program: 06 - decode difference
Difficulty: Medium
Feature: URI Encoding
Edition: ES3
Concept: decode difference
What you will learn:
Encode complete URIs or individual components and decode malformed input safely. Focus: decode difference.
*/

console.log(decodeURI("%3F"), decodeURIComponent("%3F"));
/*
Expected Output:

%3F ?
*/
