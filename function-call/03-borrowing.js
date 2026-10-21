/*
Program: 03 - borrowing
Difficulty: Easy
Feature: Function call
Edition: ES3
Concept: borrowing
What you will learn:
Invoke a normal function with an explicit receiver and individual arguments. Focus: borrowing.
*/

const obj = {
    read() {
        return this.value;
    }
};
console.log(obj.read.call({ value: 8 }));
/*
Expected Output:

8
*/
