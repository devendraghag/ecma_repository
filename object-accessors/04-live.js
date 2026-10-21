/*
Program: 04 - live
Difficulty: Medium
Feature: Getters and Setters
Edition: ES5
Concept: live
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: live.
*/

const x = {
    price: 100,
    get tax() {
        return this.price * 0.18;
    }
};
x.price = 200;
console.log(x.tax);
/*
Expected Output:

36
*/
