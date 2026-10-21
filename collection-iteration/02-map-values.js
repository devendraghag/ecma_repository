/*
Program: 02 - map values
Difficulty: Easy
Feature: Map and Set Iteration APIs
Edition: ES2015
Concept: map values
What you will learn:
Inspect keys, values, entries, forEach arguments, clearing, and insertion order. Focus: map values.
*/

console.log(
    [
        ...new Map([
            ["a", 1],
            ["b", 2]
        ]).values()
    ].join(",")
);
/*
Expected Output:

1,2
*/
