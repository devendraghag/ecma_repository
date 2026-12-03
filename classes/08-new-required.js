/*
Program: 08 - new required
Difficulty: Hard
Feature: Classes and Class Expressions
Edition: ES2015
Concept: new required
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: new required.
*/

class Item {}
try {
    Item();
} catch (e) {
    console.log(e.name);
}
/*
Expected Output:

TypeError
*/
