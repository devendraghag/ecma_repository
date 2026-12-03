/*
Program: 09 — compare mutation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Array.toSpliced()
Concept: compare mutation
What you will learn:
How to use Array.toSpliced() for this use case.
*/

const a=[1,2,3]; const b=[...a]; b.splice(1,1); const c=a.toSpliced(1,1); console.log(a.join(","),b.join(","),c.join(","));

/*
Expected Output:

1,2,3 1,3 1,3
*/
