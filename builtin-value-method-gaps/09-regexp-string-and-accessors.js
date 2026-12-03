/*
Program: 09 - regexp string and accessors
Difficulty: Hard
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: regexp string and accessors
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: regexp string and accessors.
*/

const r = /a/gi;
console.log(
    r.toString(),
    r.dotAll,
    r.global,
    r.ignoreCase,
    r.multiline,
    r.source
);
/*
Expected Output:

/a/gi false true true false a
*/
