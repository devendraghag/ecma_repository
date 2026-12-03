/*
Program: 08 - string wrapper and locale case
Difficulty: Hard
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: string wrapper and locale case
What you will learn:
Show explicit primitive extraction, locale conversion, legacy object accessors, and numeric constants across ECMAScript built-ins. Focus: string wrapper and locale case.
*/

const s = new String("hello");
console.log(s.toString(), s.valueOf(), "hello".toLocaleUpperCase("en-US"));
/*
Expected Output:

hello hello HELLO
*/
