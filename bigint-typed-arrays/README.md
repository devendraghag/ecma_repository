# BigInt Typed Arrays

Edition: **ES2020**

## What is this feature?

Store signed and unsigned 64-bit integers and access them through DataView.

## Basic syntax

```js
console.log(new BigInt64Array([7n])[0].toString());
```

## How it works

- **signed:** signed.
- **unsigned:** unsigned.
- **negative:** negative.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-signed.js](01-signed.js) | Easy | signed |
| 02 | [02-unsigned.js](02-unsigned.js) | Easy | unsigned |
| 03 | [03-negative.js](03-negative.js) | Easy | negative |
| 04 | [04-wrap-unsigned.js](04-wrap-unsigned.js) | Medium | wrap unsigned |
| 05 | [05-wrap-signed.js](05-wrap-signed.js) | Medium | wrap signed |
| 06 | [06-number-rejected.js](06-number-rejected.js) | Medium | number rejected |
| 07 | [07-bytes.js](07-bytes.js) | Hard | bytes |
| 08 | [08-dataview-signed.js](08-dataview-signed.js) | Hard | DataView signed |
| 09 | [09-dataview-unsigned.js](09-dataview-unsigned.js) | Hard | DataView unsigned |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | ID batch |

## Run a program

From the repository root:

```sh
node bigint-typed-arrays/01-signed.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Store signed and unsigned 64-bit integers and access them through DataView.

**What is the smallest example?** See Program 01, which demonstrates signed.

**Which edge case should I study?** Program 07 demonstrates bytes. bytes.

**How can it be used in a workflow?** Program 10 demonstrates ID batch.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** wrap unsigned. Expected output: "18446744073709551615".

**What does Program 05 demonstrate?** wrap signed. Expected output: "-1".

**What does Program 06 demonstrate?** number rejected. Expected output: "TypeError".

**What does Program 08 demonstrate?** DataView signed. Expected output: "-9".

**What does Program 09 demonstrate?** DataView unsigned. Expected output: "9007199254740993".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
