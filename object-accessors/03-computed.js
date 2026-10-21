/*
Program: 03 - computed
Difficulty: Easy
Feature: Getters and Setters
Edition: ES5
Concept: computed
What you will learn:
Expose computed properties and validate updates through accessor syntax. Focus: computed.
*/

const x = {
    price: 100,
    qty: 3,
    get total() {
        return this.price * this.qty;
    }
};
console.log(x.total);
/*
Expected Output:

300
*/
