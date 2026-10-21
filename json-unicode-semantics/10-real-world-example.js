/*
Program: 10 - safe transport
Difficulty: Real-world / Interview
Feature: JSON Unicode Improvements
Edition: ES2019
Concept: safe transport
What you will learn:
Serialize lone surrogates safely and accept JSON-superset line separators in string source. Focus: safe transport.
*/

const values = ["ok", "\ud800", "😀"];
const data = JSON.stringify(values);
console.log(JSON.parse(data).length, data.includes("\\ud800"));
/*
Expected Output:

3 true
*/
