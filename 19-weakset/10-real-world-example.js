/*
Program: 10 — request processing marker
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: WeakSet
Concept: request processing marker
What you will learn:
How to use WeakSet for this specific use case.
*/

const handled=new WeakSet(); const request={id:7}; handled.add(request); console.log(`handled:${handled.has(request)}`);

/*
Expected Output:

handled:true
*/
