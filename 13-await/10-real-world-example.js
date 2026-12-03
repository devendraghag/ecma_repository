/*
Program: 10 — async workflow
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: await
Concept: async workflow
What you will learn:
How to use await for this specific use case.
*/

const load=async()=>({total:1000,paid:true});
async function process(){const order=await load(); if(order.paid) return `RECEIPT:${order.total}`; return "PENDING";}
process().then(console.log);

/*
Expected Output:

RECEIPT:1000
*/
