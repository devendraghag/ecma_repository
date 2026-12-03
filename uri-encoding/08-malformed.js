/*
Program: 08 - malformed
Difficulty: Hard
Feature: URI Encoding
Edition: ES3
Concept: malformed
What you will learn:
Encode complete URIs or individual components and decode malformed input safely. Focus: malformed.
*/

try {
    decodeURIComponent("%ZZ");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

URIError
*/
