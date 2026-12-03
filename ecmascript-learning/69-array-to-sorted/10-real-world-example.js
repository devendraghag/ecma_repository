/*
Program: 10 — sort business records immutably
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.toSorted()
Concept: sort business records immutably
What you will learn:
How to use Array.toSorted() for this use case.
*/

const orders=[{id:1,total:500},{id:2,total:200},{id:3,total:800}]; const ranked=orders.toSorted((a,b)=>b.total-a.total); console.log(orders.map(o=>o.id).join(","),ranked.map(o=>o.id).join(","));

/*
Expected Output:

1,2,3 3,1,2
*/
