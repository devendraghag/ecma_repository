/*
Program: 08 - no local parameter
Difficulty: Hard
Feature: Optional Catch Binding
Edition: ES2019
Concept: no local parameter
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: no local parameter.
*/

let handled = false;
try {
    throw 1;
} catch {
    handled = true;
}
console.log(handled);
/*
Expected Output:

true
*/
