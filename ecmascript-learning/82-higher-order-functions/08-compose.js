/*
Program: 08 — compose functions
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Higher-Order Functions
Concept: compose functions
What you will learn:
How to use Higher-Order Functions for this use case.
*/

const compose=(f,g)=>x=>f(g(x)); const double=x=>x*2,inc=x=>x+1; console.log(compose(double,inc)(3));

/*
Expected Output:

8
*/
