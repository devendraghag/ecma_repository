/*
Program: 03 - toStringTag
Difficulty: Easy
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: toStringTag
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: toStringTag.
*/

const x = { [Symbol.toStringTag]: "Order" };
console.log(Object.prototype.toString.call(x));
/*
Expected Output:

[object Order]
*/
