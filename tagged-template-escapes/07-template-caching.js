/*
Program: 07 - template caching
Difficulty: Hard
Feature: Tagged Template Escape Semantics
Edition: ES2018
Concept: template caching
What you will learn:
Observe undefined cooked values for invalid escapes while raw source remains available. Focus: template caching.
*/

function tag(s) {
    return s;
}
function run() {
    return tag`x`;
}
console.log(run() === run());
/*
Expected Output:

true
*/
