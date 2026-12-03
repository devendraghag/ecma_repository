/*
Program: 03 — exclude multiple fields
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Object Rest
Concept: exclude multiple fields
What you will learn:
How to use Object Rest for this use case.
*/

const {id,status,...details}={id:1,status:"NEW",name:"A",age:30}; console.log(JSON.stringify(details));

/*
Expected Output:

{"name":"A","age":30}
*/
