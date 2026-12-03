/*
Program: 05 - no local capture
Difficulty: Medium
Feature: Function Constructor
Edition: ES1+
Concept: no local capture
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: no local capture.
*/

function make() {
    const hiddenValue = 7;
    return new Function("return typeof hiddenValue;");
}
console.log(make()());
/*
Expected Output:

undefined
*/
