/*
Program: 01 - creation
Difficulty: Easy
Feature: Typed Arrays
Edition: ES2015–ES2025
Concept: creation
What you will learn:
Store numeric values in fixed-width binary views rather than ordinary arrays. Focus: creation.
*/

console.log([...new Uint8Array([1, 2, 3])].join(","));
/*
Expected Output:

1,2,3
*/
