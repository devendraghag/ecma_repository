/*
Program: 10 — service callback context
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Lexical this
Concept: service callback context
What you will learn:
How to use Lexical this for this use case.
*/

class OrderService{constructor(){this.prefix="ORD";} format(ids){return ids.map(id=>`${this.prefix}-${id}`);}} const s=new OrderService(); console.log(s.format([1,2]).join(","));

/*
Expected Output:

ORD-1,ORD-2
*/
