/*
Program: 10 — paginated-style custom iterable
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Iterators
Concept: paginated-style custom iterable
What you will learn:
How to use Iterators for this specific use case.
*/

const pages={data:[[1,2],[3,4]],*[Symbol.iterator](){for(const page of this.data) yield page;}}; for(const page of pages) console.log(page.join(","));

/*
Expected Output:

1,2
3,4
*/
