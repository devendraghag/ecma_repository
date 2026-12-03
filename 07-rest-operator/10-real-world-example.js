/*
Program: 10 — salary report
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Rest Operator
Concept: salary report
What you will learn:
How to use Rest Operator for this specific use case.
*/

function payroll(company, ...employees) {
    const total = employees.reduce((sum,e)=>sum+e.salary,0);
    return `${company}:${employees.length}:${total}`;
}
console.log(payroll("ABC",{salary:50000},{salary:60000}));

/*
Expected Output:

ABC:2:110000
*/
