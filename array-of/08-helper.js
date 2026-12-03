/*
Program: 08 — wrapper helper
Difficulty: Hard
Feature: Array.of()
Concept: wrapper helper
What you will learn:
How to use Array.of() for this specific use case.
*/

function list(...values) {
    return Array.of(...values);
}
console.log(list("x", "y").join(","));

/*
Expected Output:

x,y
*/
