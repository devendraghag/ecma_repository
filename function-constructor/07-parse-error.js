/*
Program: 07 - parse error
Difficulty: Hard
Feature: Function Constructor
Edition: ES1+
Concept: parse error
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: parse error.
*/

try {
    new Function("return );");
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

SyntaxError
*/
