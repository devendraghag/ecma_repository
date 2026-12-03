/*
Program: 10 - trusted formula
Difficulty: Real-world / Interview
Feature: Function Constructor
Edition: ES1+
Concept: trusted formula
What you will learn:
Construct functions from fixed trusted strings and observe global rather than local scope. Focus: trusted formula.
*/

console.log(new Function("subtotal", "tax", "return subtotal + tax;")(100, 18));
/*
Expected Output:

118
*/
