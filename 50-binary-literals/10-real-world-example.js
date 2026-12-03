/*
Program: 10 — feature flag bitmask
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Binary Literals
Concept: feature flag bitmask
What you will learn:
How to use Binary Literals for this use case.
*/

const DARK=0b001, BETA=0b010, EXPORT=0b100; const flags=DARK|EXPORT; console.log(`dark:${!!(flags&DARK)},beta:${!!(flags&BETA)},export:${!!(flags&EXPORT)}`);

/*
Expected Output:

dark:true,beta:false,export:true
*/
