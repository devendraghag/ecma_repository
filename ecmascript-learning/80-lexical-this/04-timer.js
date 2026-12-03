/*
Program: 04 — arrow in timer keeps this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output, setTimeout for timing.
Difficulty: Medium
Feature: Lexical this
Concept: arrow in timer keeps this
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:5,run(){setTimeout(()=>console.log(this.value),1);}}; obj.run();

/*
Expected Output:

5
*/
