/*
Program: 07 — nested parameter destructuring
Difficulty: Medium-Hard
Feature: Parameter Destructuring
Concept: nested parameter destructuring
What you will learn:
How to use Parameter Destructuring for this use case.
*/

function city({ address: { city } }) {
    console.log(city);
}
city({ address: { city: "Mumbai" } });

/*
Expected Output:

Mumbai
*/
