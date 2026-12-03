/*
Program: 10 — batch processing with partial failures
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Promise.allSettled()
Concept: batch processing with partial failures
What you will learn:
How to use Promise.allSettled() for this use case.
*/

const tasks=[Promise.resolve("A"),Promise.reject(new Error("B failed")),Promise.resolve("C")]; Promise.allSettled(tasks).then(r=>console.log(r.map(x=>x.status==="fulfilled"?x.value:x.reason.message).join("|")));

/*
Expected Output:

A|B failed|C
*/
