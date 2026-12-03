/*
Program: 06 — arrow property can preserve instance this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Lexical this
Concept: arrow property can preserve instance this
What you will learn:
How to use Lexical this for this use case.
*/

class Counter{constructor(){this.value=2; this.read=()=>this.value;}} const c=new Counter(); const fn=c.read; console.log(fn());

/*
Expected Output:

2
*/
