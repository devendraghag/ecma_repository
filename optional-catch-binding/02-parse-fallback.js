/*
Program: 02 - parse fallback
Difficulty: Easy
Feature: Optional Catch Binding
Edition: ES2019
Concept: parse fallback
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: parse fallback.
*/

let x;
try {
    x = JSON.parse("bad");
} catch {
    x = {};
}
console.log(JSON.stringify(x));
/*
Expected Output:

{}
*/
