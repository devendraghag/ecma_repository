/*
Program: 10 - order status
Difficulty: Real-world / Interview
Feature: Object groupBy
Edition: ES2024
Concept: order status
What you will learn:
Group iterable values into arrays indexed by coerced property keys. Focus: order status.
*/

if (typeof Object.groupBy === "function") {
    const rows = [
        { s: "PAID", id: 1 },
        { s: "NEW", id: 2 },
        { s: "PAID", id: 3 }
    ];
    const groups = Object.groupBy(rows, (x) => x.s);
    console.log(groups.PAID.map((x) => x.id).join(","));
} else {
    console.log("SKIP: Object groupBy is not supported by this runtime");
}
/*
Expected Output (when supported):

1,3

Unsupported runtime output:
SKIP: Object groupBy is not supported by this runtime
*/
