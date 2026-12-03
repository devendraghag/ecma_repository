/*
Program: 02 - setter
Difficulty: Easy
Feature: Getters and Setters
Edition: ES5
Concept: setter
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: setter.
*/

const x = {
    _v: 0,
    set value(n) {
        this._v = n;
    }
};
x.value = 5;
console.log(x._v);
/*
Expected Output:

5
*/
