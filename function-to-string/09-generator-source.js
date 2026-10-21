/*
Program: 09 - generator source
Difficulty: Hard
Feature: Function toString
Edition: ES2019
Concept: generator source
What you will learn:
Inspect function source while distinguishing native or bound placeholders. Focus: generator source.
*/

function* gen() {
    yield 1;
}
console.log(gen.toString().includes("yield"));
/*
Expected Output:

true
*/
