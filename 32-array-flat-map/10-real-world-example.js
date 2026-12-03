/*
Program: 10 — order item normalization
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.flatMap()
Concept: order item normalization
What you will learn:
How to use Array.flatMap() for this use case.
*/

const orders=[{id:1,items:[{sku:"A"},{sku:"B"}]},{id:2,items:[{sku:"C"}]}]; const rows=orders.flatMap(o=>o.items.map(i=>({orderId:o.id,sku:i.sku}))); console.log(rows.map(r=>`${r.orderId}:${r.sku}`).join(","));

/*
Expected Output:

1:A,1:B,2:C
*/
