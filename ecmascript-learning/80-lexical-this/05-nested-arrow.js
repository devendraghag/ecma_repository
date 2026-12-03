/*
Program: 05 — nested arrows share lexical this
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Medium
Feature: Lexical this
Concept: nested arrows share lexical this
What you will learn:
How to use Lexical this for this use case.
*/

const obj={value:3,run(){const a=()=>()=>this.value; console.log(a()());}}; obj.run();

/*
Expected Output:

3
*/
