/*
Program: 08 - invalid form
Difficulty: Hard
Feature: Unicode Strings
Edition: ES2015
Concept: invalid form
What you will learn:
Distinguish UTF-16 code units, code points, normalization, and Unicode escapes. Focus: invalid form.
*/

try {
    "x".normalize("BAD");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
