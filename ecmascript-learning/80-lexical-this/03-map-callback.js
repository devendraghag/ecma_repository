/*
Program: 03 — arrow callback keeps method this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Lexical this
Concept: arrow callback keeps method this
What you will learn:
How to use Lexical this for this use case.
*/

const obj={prefix:"X",items:["A","B"],labels(){return this.items.map(x=>this.prefix+x);}}; console.log(obj.labels().join(","));

/*
Expected Output:

XA,XB
*/
