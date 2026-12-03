/*
Program: 10 — domain object methods
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Method Shorthand
Concept: domain object methods
What you will learn:
How to use Method Shorthand for this use case.
*/

const order={total:100,status:"NEW",pay(){this.status="PAID";},summary(){return `${this.status}:${this.total}`;}}; order.pay(); console.log(order.summary());

/*
Expected Output:

PAID:100
*/
