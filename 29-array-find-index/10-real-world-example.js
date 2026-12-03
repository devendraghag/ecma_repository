/*
Program: 10 — inventory record update
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.findIndex()
Concept: inventory record update
What you will learn:
How to use Array.findIndex() for this specific use case.
*/

const inventory=[{sku:"A",stock:2},{sku:"B",stock:5}]; const i=inventory.findIndex(x=>x.sku==="B"); inventory[i]={...inventory[i],stock:inventory[i].stock-1}; console.log(inventory[i].stock);

/*
Expected Output:

4
*/
