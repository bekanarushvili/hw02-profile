// profile.js - my profile card
const firstName = "Nino";
let age = 19;
let sessionsDone = 1;
// add your variables here
const homeTown = "Batumi";
let isStudent = true;

sessionsDone = sessionsDone + 1; // Increment session count after completing the current lesson

console.log("--- Profile Card ---");
console.log(`Hi, I am ${firstName}.`);
console.log(`I am ${age} years old, I am from ${homeTown}, and I have done ${sessionsDone} sessions.`);
console.log(`Currently a student: ${isStudent}`);

// Verify primitive data types for required variables
console.log("--- Data types used in this task ---");
console.log(typeof firstName); // string
console.log(typeof age); // number
console.log(typeof isStudent); // boolean