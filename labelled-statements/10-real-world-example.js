/*
Program: 10 - inventory
Difficulty: Real-world / Interview
Feature: Labelled Statements
Edition: ES3
Concept: inventory
What you will learn:
Exit enclosing blocks and control outer loop iterations. Focus: inventory.
*/

let sku;
inventory: for (const shelf of [["A", "B"], ["C"]]) {
    for (const item of shelf) {
        if (item === "B") {
            sku = item;
            break inventory;
        }
    }
}
console.log("FOUND:" + sku);
/*
Expected Output:

FOUND:B
*/
