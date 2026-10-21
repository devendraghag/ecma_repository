/*
Program: 02 - receiver
Difficulty: Easy
Feature: Function apply
Edition: ES3
Concept: receiver
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: receiver.
*/

function add(a, b) {
    return this.base + a + b;
}
console.log(add.apply({ base: 10 }, [2, 3]));
/*
Expected Output:

15
*/
