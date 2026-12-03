/*
Program: 10 - change detection
Difficulty: Real-world / Interview
Feature: Object is
Edition: ES2015
Concept: change detection
What you will learn:
Compare SameValue equality with strict equality. Focus: change detection.
*/

const before = NaN,
    after = NaN;
console.log("Changed: " + !Object.is(before, after));
/*
Expected Output:

Changed: false
*/
