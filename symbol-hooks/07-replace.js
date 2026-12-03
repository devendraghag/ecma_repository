/*
Program: 07 - replace
Difficulty: Hard
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: replace
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: replace.
*/

const p = {
    [Symbol.replace](text, replacement) {
        return replacement + ":" + text;
    }
};
console.log("abc".replace(p, "X"));
/*
Expected Output:

X:abc
*/
