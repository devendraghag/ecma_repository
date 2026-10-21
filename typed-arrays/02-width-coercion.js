/*
Program: 02 - width coercion
Difficulty: Easy
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: width coercion
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: width coercion.
*/

console.log(new Uint8Array([257, -1]).join(","));
/*
Expected Output:

1,255
*/
