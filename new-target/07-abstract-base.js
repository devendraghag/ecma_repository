/*
Program: 07 - abstract base
Difficulty: Hard
Feature: new.target
Edition: ES2015
Concept: abstract base
What you will learn:
Detect construction and observe the target forwarded by super or Reflect.construct. Focus: abstract base.
*/

class A {
    constructor() {
        if (new.target === A) throw new TypeError("abstract");
    }
}
try {
    new A();
} catch (e) {
    console.log(e.message);
}
/*
Expected Output:

abstract
*/
