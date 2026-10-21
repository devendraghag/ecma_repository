/*
Program: 10 - polymorphic model
Difficulty: Real-world / Interview
Feature: new.target
Edition: ES2015
Concept: polymorphic model
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: polymorphic model.
*/

class Model {
    constructor() {
        this.kind = new.target.name;
    }
}
class Order extends Model {}
console.log(new Order().kind);
/*
Expected Output:

Order
*/
