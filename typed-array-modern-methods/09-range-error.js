/*
Program: 09 - range error
Difficulty: Hard
Feature: Modern Typed Array Methods
Edition: ES2022–ES2023
Concept: range error
What you will learn:
Apply relative indexing, reverse search, and copying methods to typed arrays. Focus: range error.
*/

try {
    new Uint8Array([1]).with(5, 9);
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

RangeError
*/
