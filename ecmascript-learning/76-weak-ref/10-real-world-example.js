/*
Program: 10 — educational weak cache
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: WeakRef
Concept: educational weak cache
What you will learn:
How to use WeakRef for this use case.
*/

class WeakCache{constructor(){this.map=new Map();} set(k,v){this.map.set(k,new WeakRef(v));} get(k){return this.map.get(k)?.deref();}} const cache=new WeakCache(); const value={id:9}; cache.set("x",value); console.log(cache.get("x")?.id);

/*
Expected Output:

9
*/
