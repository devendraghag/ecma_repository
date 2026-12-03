/*
Program: 10 - resource flag
Difficulty: Real-world / Interview
Feature: Try Catch Finally
Edition: ES3
Concept: resource flag
What you will learn:
Handle synchronous errors and cleanup on success, failure, or return. Focus: resource flag.
*/

let locked = true;
try {
    console.log("processing");
} finally {
    locked = false;
}
console.log(locked);
/*
Expected Output:

processing
false
*/
