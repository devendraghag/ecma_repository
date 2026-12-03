/*
Program: 05 - live object
Difficulty: Medium
Feature: Function bind
Edition: ES5
Concept: live object
What you will learn:
Create a bound receiver and partially apply leading arguments. Focus: live object.
*/

const obj = { value: 1 };
function read() {
    return this.value;
}
const f = read.bind(obj);
obj.value = 9;
console.log(f());
/*
Expected Output:

9
*/
