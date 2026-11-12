/*
Program: 01 - object valueOf
Difficulty: Easy
Feature: Built-in Value and Conversion Methods
Edition: ES1+
Concept: object valueOf
What you will learn:
Show explicit primitive extraction and conversion methods across common ECMAScript built-ins. Focus: object valueOf.
*/

const x = {
    valueOf() {
        return 7;
    }
};
console.log(x.valueOf());
/*
Expected Output:

7
*/
