/*
Program: 03 — deep optional access
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Easy
Feature: Optional Chaining ?. 
Concept: deep optional access
What you will learn:
How to use Optional Chaining ?.  for this use case.
*/

const user={profile:{address:{city:"Mumbai"}}}; console.log(user?.profile?.address?.city);

/*
Expected Output:

Mumbai
*/
