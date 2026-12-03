/*
Program: 03 - comments preserved
Difficulty: Easy
Feature: Function toString
Edition: ES2019
Concept: comments preserved
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: comments preserved.
*/

const f = function () {
    /* retained */ return 1;
};
console.log(f.toString().includes("retained"));
/*
Expected Output:

true
*/
