/*
Program: 10 — report generation
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Template Literals
Concept: report generation
What you will learn:
How to use Template Literals for this specific use case.
*/

const employee = { name: "Ravi", salary: 50000, bonus: 5000 };
const report = `Employee: ${employee.name}
Pay: ${employee.salary + employee.bonus}`;
console.log(report);

/*
Expected Output:

Employee: Ravi
Pay: 55000
*/
