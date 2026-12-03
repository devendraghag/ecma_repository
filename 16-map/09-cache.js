/*
Program: 09 — simple cache
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Map
Concept: simple cache
What you will learn:
How to use Map for this specific use case.
*/

const cache=new Map(); function square(n){if(!cache.has(n)) cache.set(n,n*n); return cache.get(n);} console.log(square(5),square(5),cache.size);

/*
Expected Output:

25 25 1
*/
