/*
Program: 10 — multi-step workflow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Promises
Concept: multi-step workflow
What you will learn:
How to use Promises for this specific use case.
*/

const loadUser=()=>Promise.resolve({id:1});
const loadOrders=user=>Promise.resolve([user.id*100,user.id*200]);
loadUser().then(loadOrders).then(o=>console.log(o.join(",")));

/*
Expected Output:

100,200
*/
