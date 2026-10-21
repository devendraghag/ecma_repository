/*
Program: 04 - finally
Difficulty: Medium
Feature: Optional Catch Binding
Edition: ES2019
Concept: finally
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: finally.
*/

try {
    throw 1;
} catch {
    console.log("caught");
} finally {
    console.log("cleanup");
}
/*
Expected Output:

caught
cleanup
*/
