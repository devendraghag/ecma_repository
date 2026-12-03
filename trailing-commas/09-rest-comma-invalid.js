/*
Program: 09 - rest comma invalid
Difficulty: Hard
Feature: Trailing Commas
Edition: ES2017
Concept: rest comma invalid
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: rest comma invalid.
*/

try {
    new Function("...args,", "return args.length;");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
