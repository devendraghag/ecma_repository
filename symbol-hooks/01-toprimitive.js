/*
Program: 01 - toPrimitive
Difficulty: Easy
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: toPrimitive
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: toPrimitive.
*/

const x = {
    [Symbol.toPrimitive](hint) {
        return hint === "number" ? 7 : "item";
    }
};
console.log(+x, String(x));
/*
Expected Output:

7 item
*/
