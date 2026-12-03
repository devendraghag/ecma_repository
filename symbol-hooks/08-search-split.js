/*
Program: 08 - search split
Difficulty: Hard
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: search split
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: search split.
*/

const p = {
    [Symbol.search]() {
        return 2;
    },
    [Symbol.split](text) {
        return [text, "tail"];
    }
};
console.log("abc".search(p), "abc".split(p).join(","));
/*
Expected Output:

2 abc,tail
*/
