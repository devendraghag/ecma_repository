/*
Program: 10 — conceptual image cache
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Weak References
Concept: conceptual image cache
What you will learn:
How to use Weak References for this use case.
*/

const cache=new Map(); const image={id:"img1"}; cache.set(image.id,new WeakRef(image)); console.log(cache.get("img1").deref()?.id);

/*
Expected Output:

img1
*/
