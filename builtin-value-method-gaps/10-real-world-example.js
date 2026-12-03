/*
Program: 10 - locale conversions
Difficulty: Real-world / Interview
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: locale conversions
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: locale conversions.
*/

console.log(
    (1234).toLocaleString("en-US"),
    1234n.toLocaleString("en-US"),
    [1, 2].toString(),
    [1, 2].toLocaleString("en-US")
);
/*
Expected Output:

1,234 1,234 1,2 1,2
*/
