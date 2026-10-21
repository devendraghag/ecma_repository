/*
Program: 06 - method source
Difficulty: Medium
Feature: Function toString
Edition: ES2019
Concept: method source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: method source.
*/

const x = {
    read() {
        return 7;
    }
};
console.log(x.read.toString().includes("read"));
/*
Expected Output:

true
*/
