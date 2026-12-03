/*
Program: 07 — conditional property handling
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: for...in
Concept: conditional property handling
What you will learn:
How to use for...in for this specific use case.
*/

const flags={a:true,b:false,c:true};
for(const key in flags) if(flags[key]) console.log(key);

/*
Expected Output:

a
c
*/
