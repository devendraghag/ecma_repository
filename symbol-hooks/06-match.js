/*
Program: 06 - match
Difficulty: Medium
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: match
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: match.
*/

const p = {
    [Symbol.match](text) {
        return text.toUpperCase();
    }
};
console.log("abc".match(p));
/*
Expected Output:

ABC
*/
