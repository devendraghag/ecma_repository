/*
Program: 05 - global required
Difficulty: Medium
Feature: String matchAll
Edition: ES2020
Concept: global required
What you will learn:
Iterate all regex matches with capture groups without manually managing lastIndex. Focus: global required.
*/

try {
    [..."abc".matchAll(/a/)];
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
