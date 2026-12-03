/*
Program: 10 - invoice
Difficulty: Real-world / Interview
Feature: Function apply
Edition: ES3
Concept: invoice
What you will learn:
Pass an array-like argument list and an explicit receiver. Focus: invoice.
*/

function total(tax, shipping) {
    return this.subtotal + tax + shipping;
}
console.log(total.apply({ subtotal: 100 }, [18, 10]));
/*
Expected Output:

128
*/
