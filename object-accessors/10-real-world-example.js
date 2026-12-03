/*
Program: 10 - account
Difficulty: Real-world / Interview
Feature: Getters and Setters
Edition: ES5
Concept: account
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: account.
*/

const x = {
    _cents: 0,
    set balance(n) {
        this._cents = Math.round(n * 100);
    },
    get balance() {
        return this._cents / 100;
    }
};
x.balance = 12.34;
console.log(x.balance);
/*
Expected Output:

12.34
*/
