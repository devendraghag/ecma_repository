/*
Program: 04 - derived target
Difficulty: Medium
Feature: new.target
Edition: ES2015
Concept: derived target
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: derived target.
*/

class A {
    constructor() {
        console.log(new.target.name);
    }
}
class B extends A {}
new B();
/*
Expected Output:

B
*/
