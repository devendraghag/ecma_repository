/*
Program: 07 - with
Difficulty: Hard
Feature: Modern Typed Array Methods
Edition: ES2022–ES2023
Concept: with
What you will learn:
Apply relative indexing, reverse search, and copying methods to typed arrays. Focus: with.
*/

console.log(new Uint8Array([1, 2, 3]).with(-1, 9).join(","));
/*
Expected Output:

1,2,9
*/
