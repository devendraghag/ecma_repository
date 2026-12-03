/*
Program: 10 — record lookup
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Array.find()
Concept: record lookup
What you will learn:
How to use Array.find() for this specific use case.
*/

const products=[{sku:"A1",price:100},{sku:"B2",price:250}]; const product=products.find(p=>p.sku==="B2"); console.log(`${product.sku}:${product.price}`);

/*
Expected Output:

B2:250
*/
