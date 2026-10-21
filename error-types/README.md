# Built-in Error Types

Edition: **ES3+**

## What is this feature?

Distinguish syntax, type, reference, range, URI, eval, and aggregate failures.

## Basic syntax

```js
console.log(new Error("failed").message);
```

## How it works

- **Error:** Error.
- **TypeError:** TypeError.
- **ReferenceError:** ReferenceError.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-error.js](01-error.js) | Easy | Error |
| 02 | [02-typeerror.js](02-typeerror.js) | Easy | TypeError |
| 03 | [03-referenceerror.js](03-referenceerror.js) | Easy | ReferenceError |
| 04 | [04-rangeerror.js](04-rangeerror.js) | Medium | RangeError |
| 05 | [05-syntaxerror.js](05-syntaxerror.js) | Medium | SyntaxError |
| 06 | [06-urierror.js](06-urierror.js) | Medium | URIError |
| 07 | [07-legacy-evalerror.js](07-legacy-evalerror.js) | Hard | legacy EvalError |
| 08 | [08-aggregate.js](08-aggregate.js) | Hard | aggregate |
| 09 | [09-custom-error.js](09-custom-error.js) | Hard | custom error |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | cause chain |

## Run a program

From the repository root:

```sh
node error-types/01-error.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Distinguish syntax, type, reference, range, URI, eval, and aggregate failures.

**What is the smallest example?** See Program 01, which demonstrates Error.

**Which edge case should I study?** Program 07 demonstrates legacy EvalError. EvalError remains for compatibility; current eval syntax failures normally throw SyntaxError..

**How can it be used in a workflow?** Program 10 demonstrates cause chain.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** RangeError. Expected output: "RangeError".

**What does Program 05 demonstrate?** SyntaxError. Expected output: "SyntaxError".

**What does Program 06 demonstrate?** URIError. Expected output: "URIError".

**What does Program 08 demonstrate?** aggregate. Expected output: "1".

**What does Program 09 demonstrate?** custom error. Expected output: "ValidationError: invalid".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
