/*
Program: 07 - sloppy mapped
Difficulty: Hard
Feature: Arguments Object
Edition: ES1+
Concept: sloppy mapped
What you will learn:
Standalone CommonJS without a strict directive maps simple parameters to arguments..
*/

function f(a) {
    arguments[0] = 9;
    return a;
}
console.log(f(1));
/*
Expected Output:

9
*/
