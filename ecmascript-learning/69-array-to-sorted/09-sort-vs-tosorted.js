/*
Program: 09 — compare mutation behavior
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.toSorted()
Concept: compare mutation behavior
What you will learn:
How to use Array.toSorted() for this use case.
*/

const a=[2,1]; const b=[...a]; b.sort(); const c=a.toSorted(); console.log(a.join(","),b.join(","),c.join(","));

/*
Expected Output:

2,1 1,2 1,2
*/
