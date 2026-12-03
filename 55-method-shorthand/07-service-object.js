/*
Program: 07 — service object
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Method Shorthand
Concept: service object
What you will learn:
How to use Method Shorthand for this use case.
*/

const service={find(id){return {id};},save(x){return !!x;}}; console.log(service.save(service.find(1)));

/*
Expected Output:

true
*/
