/*
Program: 05 - shared method
Difficulty: Medium
Feature: Classes and Class Expressions
Edition: ES2015
Concept: shared method
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: shared method.
*/

class Item {
    read() {
        return 1;
    }
}
console.log(new Item().read === new Item().read);
/*
Expected Output:

true
*/
