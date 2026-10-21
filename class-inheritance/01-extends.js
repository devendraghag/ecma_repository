/*
Program: 01 - extends
Difficulty: Easy
Feature: Class Inheritance
Edition: ES2015
Concept: extends
What you will learn:
Extend classes, call super, override methods, and subclass built-ins. Focus: extends.
*/

class Animal {
    speak() {
        return "sound";
    }
}
class Dog extends Animal {}
console.log(new Dog().speak());
/*
Expected Output:

sound
*/
