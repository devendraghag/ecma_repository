/*
Program: 08 — closure-backed cache
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Closures with Modern ES Syntax
Concept: closure-backed cache
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function square(){const cache=new Map(); return n=>{if(!cache.has(n)) cache.set(n,n*n); return cache.get(n);};} const s=square(); console.log(s(5),s(5));

/*
Expected Output:

25 25
*/
