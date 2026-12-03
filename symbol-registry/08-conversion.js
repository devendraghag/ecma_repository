/*
Program: 08 - conversion
Difficulty: Hard
Feature: Symbol Registry
Edition: ES2015
Concept: conversion
What you will learn:
Compare unique symbols with shared symbols from the global registry. Focus: conversion.
*/

console.log(String(Symbol.for("id")));
/*
Expected Output:

Symbol(id)
*/
