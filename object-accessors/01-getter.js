/*
Program: 01 - getter
Difficulty: Easy
Feature: Getters and Setters
Edition: ES5
Concept: getter
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: getter.
*/

const x = {
    get value() {
        return 7;
    }
};
console.log(x.value);
/*
Expected Output:

7
*/
