/*
Program: 06 - return fallback
Difficulty: Medium
Feature: Optional Catch Binding
Edition: ES2019
Concept: return fallback
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: return fallback.
*/

function parse(x) {
    try {
        return JSON.parse(x);
    } catch {
        return null;
    }
}
console.log(parse("bad"));
/*
Expected Output:

null
*/
