/*
Program: 02 - captures
Difficulty: Easy
Feature: String matchAll
Edition: ES2020
Concept: captures
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: captures.
*/

console.log(
    [..."A1 B2".matchAll(/([A-Z])(\d)/g)]
        .map((m) => m[1] + ":" + m[2])
        .join(",")
);
/*
Expected Output:

A:1,B:2
*/
