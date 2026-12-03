/*
Program: 08 — compare mutating reverse
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.toReversed()
Concept: compare mutating reverse
What you will learn:
How to use Array.toReversed() for this use case.
*/

const a=[1,2,3]; const b=[...a]; b.reverse(); const c=a.toReversed(); console.log(a.join(","),b.join(","),c.join(","));

/*
Expected Output:

1,2,3 3,2,1 3,2,1
*/
