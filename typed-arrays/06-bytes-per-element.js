/*
Program: 06 - bytes per element
Difficulty: Medium
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: bytes per element
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: bytes per element.
*/

console.log(Int16Array.BYTES_PER_ELEMENT, new Int16Array(3).byteLength);
/*
Expected Output:

2 6
*/
