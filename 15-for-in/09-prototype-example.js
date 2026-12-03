/*
Program: 09 — inherited enumerable behavior
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: for...in
Concept: inherited enumerable behavior
What you will learn:
How to use for...in for this specific use case.
*/

function Base(){} Base.prototype.shared="yes";
const item=new Base(); item.local="ok";
for(const k in item) console.log(k);

/*
Expected Output:

local
shared
*/
