/*
Program: 01 - map keys
Difficulty: Easy
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: map keys
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: map keys.
*/

console.log(
    [
        ...new Map([
            ["a", 1],
            ["b", 2]
        ]).keys()
    ].join(",")
);
/*
Expected Output:

a,b
*/
