/*
Program: 07 - setter
Difficulty: Hard
Feature: Classes and Class Expressions
Edition: ES2015
Concept: setter
What you will learn:
Create class instances, methods, accessors, expressions, and inspect strict class behavior. Focus: setter.
*/

class Box {
    set value(n) {
        this.n = n;
    }
}
const x = new Box();
x.value = 7;
console.log(x.n);
/*
Expected Output:

7
*/
