/*
Program: 10 — load independent app resources
Type: JavaScript (ECMAScript language feature). Runtime APIs: console.log for output.
Difficulty: Real-world / Interview
Feature: Promise.all()
Concept: load independent app resources
What you will learn:
How to use Promise.all() for this use case.
*/

const loadUser=()=>Promise.resolve({id:1}); const loadFlags=()=>Promise.resolve(["A","B"]); const loadConfig=()=>Promise.resolve({mode:"prod"}); Promise.all([loadUser(),loadFlags(),loadConfig()]).then(([u,f,c])=>console.log(`${u.id}:${f.length}:${c.mode}`));

/*
Expected Output:

1:2:prod
*/
