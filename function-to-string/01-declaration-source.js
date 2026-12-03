/*
Program: 01 - declaration source
Difficulty: Easy
Feature: Function toString
Edition: ES2019
Concept: declaration source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: declaration source.
*/

function greet() {
    return 7;
}
console.log(greet.toString().includes("return 7"));
/*
Expected Output:

true
*/
