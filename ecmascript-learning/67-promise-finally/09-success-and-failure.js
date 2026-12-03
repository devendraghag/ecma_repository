/*
Program: 09 — same cleanup path
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Promise.finally()
Concept: same cleanup path
What you will learn:
How to use Promise.finally() for this use case.
*/

const run=ok=>(ok?Promise.resolve("ok"):Promise.reject(new Error("bad"))).finally(()=>console.log("cleanup")); run(true).then(console.log);

/*
Expected Output:

cleanup
ok
*/
