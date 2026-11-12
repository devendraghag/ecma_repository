# Remaining Proxy Traps

Edition: **ES2015**

## What is this feature?

Observe how the less commonly demonstrated Proxy traps intercept property descriptors, prototype access, and extensibility.

## Basic syntax

```js
const p = new Proxy({}, { defineProperty(t, k, d) { console.log(String(k), d.value); return Reflect.defineProperty(t, k, d); } }); p.id = 7;
```

## How it works

- **defineProperty trap:** defineProperty trap.
- **getOwnPropertyDescriptor trap:** getOwnPropertyDescriptor trap.
- **getPrototypeOf trap:** getPrototypeOf trap.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-defineproperty-trap.js](01-defineproperty-trap.js) | Easy | defineProperty trap |
| 02 | [02-getownpropertydescriptor-trap.js](02-getownpropertydescriptor-trap.js) | Easy | getOwnPropertyDescriptor trap |
| 03 | [03-getprototypeof-trap.js](03-getprototypeof-trap.js) | Easy | getPrototypeOf trap |
| 04 | [04-setprototypeof-trap.js](04-setprototypeof-trap.js) | Medium | setPrototypeOf trap |
| 05 | [05-isextensible-trap.js](05-isextensible-trap.js) | Medium | isExtensible trap |
| 06 | [06-preventextensions-trap.js](06-preventextensions-trap.js) | Medium | preventExtensions trap |
| 07 | [07-descriptor-validation.js](07-descriptor-validation.js) | Hard | descriptor validation |
| 08 | [08-prototype-invariant.js](08-prototype-invariant.js) | Hard | prototype invariant |
| 09 | [09-trap-with-reflect.js](09-trap-with-reflect.js) | Hard | trap with Reflect |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | configuration guard |

## Run a program

From the repository root:

```sh
node proxy-trap-gaps/01-defineproperty-trap.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
