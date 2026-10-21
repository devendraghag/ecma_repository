/*
Program: 03 - findLast
Difficulty: Easy
Feature: Modern Typed Array Methods
Edition: ES2022–ES2023
Concept: findLast
What you will learn:
Apply relative indexing, reverse search, and copying methods to typed arrays. Focus: findLast.
*/

console.log(new Uint8Array([1, 4, 2, 6]).findLast((n) => n % 2 === 0));
/*
Expected Output:

6
*/
