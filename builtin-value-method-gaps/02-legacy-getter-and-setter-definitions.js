/*
Program: 02 - legacy getter and setter definitions
Difficulty: Easy
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: legacy getter and setter definitions
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: legacy getter and setter definitions.
*/

const x = {};
x.__defineGetter__("name", () => "Ada");
x.__defineSetter__("age", (value) => (x.savedAge = value));
x.age = 7;
console.log(x.name, x.savedAge);
/*
Expected Output:

Ada 7
*/
