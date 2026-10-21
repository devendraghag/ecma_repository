/*
Program: 10 - Generator Function
Purpose: Produce values lazily by pausing and resuming execution.
Concept: Calling function* returns a generator iterator. next() resumes
execution until yield or completion; done indicates whether it has finished.
*/

function* orderSteps() {
    yield "CREATED";
    yield "PAID";
    return "COMPLETED";
}

const steps = orderSteps();
console.log(JSON.stringify(steps.next()));
console.log(JSON.stringify(steps.next()));
console.log(JSON.stringify(steps.next()));
console.log(JSON.stringify(steps.next()));

/*
Expected Output:
{"value":"CREATED","done":false}
{"value":"PAID","done":false}
{"value":"COMPLETED","done":true}
{"done":true}
*/
