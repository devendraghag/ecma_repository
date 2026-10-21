/*
Program: 07 — nested destructured parameter
Difficulty: Medium-Hard
Feature: Enhanced Function Parameters
Concept: nested destructured parameter
What you will learn:
How to use Enhanced Function Parameters for this use case.
*/

function city({ address: { city } }) {
    console.log(city);
}
city({ address: { city: "Mumbai" } });

/*
Expected Output:

Mumbai
*/
