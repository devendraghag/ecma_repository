/*
Program: 01 - basic catch
Difficulty: Easy
Feature: Optional Catch Binding
Edition: ES2019
Concept: basic catch
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: basic catch.
*/

try {
    throw new Error("bad");
} catch {
    console.log("handled");
}
/*
Expected Output:

handled
*/
