/*
Program: 05 - outer binding
Difficulty: Medium
Feature: Optional Catch Binding
Edition: ES2019
Concept: outer binding
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: outer binding.
*/

const error = "outer";
try {
    throw 1;
} catch {
    console.log(error);
}
/*
Expected Output:

outer
*/
