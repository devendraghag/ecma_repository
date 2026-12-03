/*
Program: 10 - multiline config call
Difficulty: Real-world / Interview
Feature: Trailing Commas
Edition: ES2017
Concept: multiline config call
What you will learn:
Use trailing commas in parameters and calls without introducing extra arguments. Focus: multiline config call.
*/

function connect(host, port,) {
    return host + ":" + port;
}
console.log(connect("localhost", 8080,));
/*
Expected Output:

localhost:8080
*/
