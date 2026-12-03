/*
Program: 07 - legacy EvalError
Difficulty: Hard
Feature: Built-in Error Types
Edition: ES3+
Concept: legacy EvalError
What you will learn:
EvalError remains for compatibility; current eval syntax failures normally throw SyntaxError..
*/

const e = new EvalError("legacy");
console.log(e.name, e instanceof Error);
/*
Expected Output:

EvalError true
*/
