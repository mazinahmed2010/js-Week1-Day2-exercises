/**
 * Day 2 Exercises: Assignment Details
 * Solutions implemented in index.js
 */

// Sample data for use across exercises
const dealerName = "  Karibu Groceries  ";
const locationName = "Kampale, Uganda";
const productCode = 12345;
const procurementRecord = "Dealer: KGL | Product: P12345 | Date: 2025-12-02";


// --- 1. String Concatenation Challenge ---
// Goal: Use the + operator to combine strings.
console.log("--- Exercise 1: String Concatenation ---");

const concatenatedMessage = "Dealer: " + dealerName.trim() + " | Location: " + locationName + " | Product Code: " + productCode;
// Note type coercion happens automatically for productCode
console.log(concatenatedMessage);


// --- 2. Template Literal Practice ---
// Goal: Rewrite concatenation using template literals (backticks and ${}).
console.log("\n--- Exercise 2: Template Literals ---");

const templateLiteralMessage = `Dealer: ${dealerName.trim()} | Location: ${locationName} | Product Code: ${productCode}`;
console.log(templateLiteralMessage);


// --- 3. Type Checking and Conversion ---
// Goal: Use typeof operator and conversion functions.
console.log("\n--- Exercise 3: Type Checking and Conversion ---");

const numAsString = "456";
const numAsNumber = 123;

console.log(`Type of "hello": ${typeof "hello"}`);
console.log(`Type of numAsNumber: ${typeof numAsNumber}`);
console.log(`Type of numAsString: ${typeof numAsString}`);

// Conversion examples
console.log(`Number("123"): ${Number("123")} (Type: ${typeof Number("123")})`);
console.log(`String(456): ${String(456)} (Type: ${typeof String(456)})`);
console.log(`Boolean(0) is Falsy: ${Boolean(0)}`);
console.log(`Boolean("hello") is Truthy: ${Boolean("hello")}`);


// --- 4. String Method Challenge ---
// Goal: Apply multiple string methods (toUpperCase(), trim(), split(), includes(), replace()).
console.log("\n--- Exercise 4: String Methods ---");

const rawInput = "  Hello World, welcome to KGL!  ";

// Chaining methods: Trim, then convert to uppercase
const processedString = rawInput.trim().toUpperCase();
console.log(`Chained methods result: ${processedString}`); 

// Using replace and includes
const updatedString = rawInput.replace("KGL", "Karibu Groceries");
console.log(`After replace: ${updatedString.trim()}`);
console.log(`Does string include "welcome"? ${rawInput.includes("welcome")}`);

// Using split
const words = updatedString.trim().split(" ");
console.log(`Words array after split: ${words}`);




