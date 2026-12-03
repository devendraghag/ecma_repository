/*
Program: 08 — entries pipeline
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Hard
Feature: Object.fromEntries()
Concept: entries pipeline
What you will learn:
How to use Object.fromEntries() for this specific use case.
*/

const source={a:1,b:2,c:3}; const out=Object.fromEntries(Object.entries(source).filter(([,v])=>v%2).map(([k,v])=>[k,v*v])); console.log(JSON.stringify(out));

/*
Expected Output:

{"a":1,"c":9}
*/
