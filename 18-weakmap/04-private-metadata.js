/*
Program: 04 — associate hidden metadata
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: WeakMap
Concept: associate hidden metadata
What you will learn:
How to use WeakMap for this specific use case.
*/

const wm=new WeakMap(); const user={name:"A"}; wm.set(user,{seen:true}); console.log(wm.get(user).seen);

/*
Expected Output:

true
*/
