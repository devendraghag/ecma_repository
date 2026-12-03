/*
Program: 10 - configured service
Difficulty: Real-world / Interview
Feature: JSON Modules and Import Attributes
Edition: ES2025
Concept: configured service
What you will learn:
Import actual JSON data with a type attribute and distinguish it from executable modules. Focus: configured service.
*/

import settings from "./settings.json" with { type: "json" };
console.log(settings.server.host + ":" + settings.server.port);
/*
Expected Output:

localhost:8080
*/
