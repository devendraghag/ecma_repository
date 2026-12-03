/*
Program: 07 — let creates per-iteration binding
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium-Hard
Feature: Closures with Modern ES Syntax
Concept: let creates per-iteration binding
What you will learn:
How to use Closures with Modern ES Syntax for this use case.
*/

const f=[]; for(let i=0;i<3;i++) f.push(()=>i); console.log(f.map(x=>x()).join(","));

/*
Expected Output:

0,1,2
*/
