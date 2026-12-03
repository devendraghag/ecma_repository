/*
Feature: Lexical this
Concept: Declare an actual class arrow field that remains bound when detached
What you will learn:
Declare an actual class arrow field that remains bound when detached.
*/

class Counter {
    value = 2;
    read = () => this.value;
}
const counter = new Counter();
const read = counter.read;
console.log(read());

/*
Expected Output:

2
*/
