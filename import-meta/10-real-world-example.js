/*
Program: 10 - asset location
Difficulty: Real-world / Interview
Feature: import.meta
Edition: ES2020
Concept: asset location
What you will learn:
Inspect module metadata without assuming nonstandard host fields exist. Focus: asset location.
*/

const location = new URL("./settings.json", import.meta.url);
console.log(location.pathname.endsWith("/settings.json"));
/*
Expected Output:

true
*/
