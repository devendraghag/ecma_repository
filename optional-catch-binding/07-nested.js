/*
Program: 07 - nested
Difficulty: Hard
Feature: Optional Catch Binding
Edition: ES2019
Concept: nested
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: nested.
*/

try {
    try {
        throw 1;
    } catch {
        throw 2;
    }
} catch {
    console.log("outer");
}
/*
Expected Output:

outer
*/
