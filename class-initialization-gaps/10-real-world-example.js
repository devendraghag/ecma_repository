/*
Program: 10 - constructor and field workflow
Difficulty: Real-world / Interview
Feature: Class Initialization Edge Cases
Edition: ES2015–ES2022
Concept: constructor and field workflow
What you will learn:
Trace base and derived initialization order and observe private brand checks on the wrong receiver. Focus: constructor and field workflow.
*/

const log = [];
class Record {
    id = (log.push("field"), 7);
    constructor() {
        log.push("constructor");
    }
}
const record = new Record();
console.log(log.join(","), record.id);
/*
Expected Output:

field,constructor 7
*/
