/*
Program: 10 - locale numeric format
Difficulty: Real-world / Interview
Feature: String Basics
Edition: ES1+
Concept: locale numeric format
What you will learn:
Search, extract, transform, compare, and format immutable strings. Focus: locale numeric format.
*/

console.log("a".localeCompare("b", "en") < 0);
console.log(
    (12.345).toFixed(2),
    (1234).toPrecision(3),
    (1000).toExponential(1)
);
/*
Expected Output:

true
12.35 1.23e+3 1.0e+3
*/
