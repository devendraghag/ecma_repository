/*
Program: 10 - query
Difficulty: Real-world / Interview
Feature: URI Encoding
Edition: ES3
Concept: query
What you will learn:
Encode complete URIs or individual components and decode malformed input safely. Focus: query.
*/

console.log("/search?q=" + encodeURIComponent("a&b"));
/*
Expected Output:

/search?q=a%26b
*/
