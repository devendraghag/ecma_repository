/*
Program: 10 — DTO-style object creation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Enhanced Object Literals
Concept: DTO-style object creation
What you will learn:
How to use Enhanced Object Literals for this specific use case.
*/

function createOrder(id,customer,total){
    const status="CREATED";
    return {id,customer,total,status, summary(){return `${id}:${customer}:${total}`;}};
}
console.log(createOrder(1,"Asha",900).summary());

/*
Expected Output:

1:Asha:900
*/
