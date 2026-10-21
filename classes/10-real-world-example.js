/*
Program: 10 - model
Difficulty: Real-world / Interview
Feature: Classes and Class Expressions
Edition: ES2015
Concept: model
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: model.
*/

class Order {
    constructor(total) {
        this.total = total;
    }
    summary() {
        return "ORDER:" + this.total;
    }
}
console.log(new Order(250).summary());
/*
Expected Output:

ORDER:250
*/
