/*
Program: 04 - concat spreadable
Difficulty: Medium
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: concat spreadable
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: concat spreadable.
*/

const x = { 0: "A", 1: "B", length: 2, [Symbol.isConcatSpreadable]: true };
console.log([].concat(x).join(","));
/*
Expected Output:

A,B
*/
