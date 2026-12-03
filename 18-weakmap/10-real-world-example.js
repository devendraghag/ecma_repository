/*
Program: 10 — request-associated metadata
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: WeakMap
Concept: request-associated metadata
What you will learn:
How to use WeakMap for this specific use case.
*/

const requestMeta=new WeakMap(); const request={path:"/orders"}; requestMeta.set(request,{start:100}); console.log(`${request.path}:${requestMeta.get(request).start}`);

/*
Expected Output:

/orders:100
*/
