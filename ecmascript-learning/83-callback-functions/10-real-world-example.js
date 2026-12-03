/*
Program: 10 — multi-step callback workflow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Callback Functions
Concept: multi-step callback workflow
What you will learn:
How to use Callback Functions for this use case.
*/

const getUser=cb=>cb({id:1}); const getOrders=(id,cb)=>cb([{id:10,userId:id}]); getUser(user=>getOrders(user.id,orders=>console.log(`${user.id}:${orders.length}`)));

/*
Expected Output:

1:1
*/
