/*
Program: 09 - valid JSON
Difficulty: Hard
Feature: Optional Catch Binding
Edition: ES2019
Concept: valid JSON
What you will learn:
Handle failures without declaring an unused exception parameter. Focus: valid JSON.
*/

function parse(x) {
    try {
        return JSON.parse(x);
    } catch {
        return {};
    }
}
console.log(parse('{"id":7}').id);
/*
Expected Output:

7
*/
