/*
Program: 04 — explicit return
Difficulty: Medium
Feature: Arrow Functions
Concept: explicit return
What you will learn:
How to use Arrow Functions for this specific use case.
*/

const classify = (score) => {
    if (score >= 60) return "PASS";
    return "FAIL";
};
console.log(classify(75));

/*
Expected Output:

PASS
*/
