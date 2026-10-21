/*
Program: 09 - matchAll
Difficulty: Hard
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: matchAll
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: matchAll.
*/

const p = {
    *[Symbol.matchAll](text) {
        yield text.toUpperCase();
    }
};
console.log([..."abc".matchAll(p)].join(","));
/*
Expected Output:

ABC
*/
