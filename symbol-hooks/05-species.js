/*
Program: 05 - species
Difficulty: Medium
Feature: Well Known Symbol Hooks
Edition: ES2015+
Concept: species
What you will learn:
Customize conversion, matching, iteration-related behavior, and object tags. Focus: species.
*/

class List extends Array {
    static get [Symbol.species]() {
        return Array;
    }
}
const x = new List(1, 2).map((n) => n * 2);
console.log(x instanceof List, Array.isArray(x));
/*
Expected Output:

false true
*/
