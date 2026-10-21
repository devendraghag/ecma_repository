/*
Program: 03 - detached method
Difficulty: Easy
Feature: Function bind
Edition: ES5
Concept: detached method
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: detached method.
*/

const obj = {
    value: 7,
    read() {
        return this.value;
    }
};
const f = obj.read.bind(obj);
console.log(f());
/*
Expected Output:

7
*/
