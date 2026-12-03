/*
Program: 10 — stateful service factory
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Closures with Modern ES Syntax
Concept: stateful service factory
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

function createCart(){let items=[]; return {add:item=>items=[...items,item],count:()=>items.length,total:()=>items.reduce((s,x)=>s+x.price,0)};} const cart=createCart(); cart.add({price:100}); cart.add({price:50}); console.log(`${cart.count()}:${cart.total()}`);

/*
Expected Output:

2:150
*/
