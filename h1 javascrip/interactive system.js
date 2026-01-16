// Interactive System - User Validation
// Practice: Variables, Prompts, Conditionals, and Data Types

// STEP 1: USER INPUT 

// Request the name and store it in a constant
const userName = prompt("Please enter your name:");

// Request the age (this returns a String initially)
const userAge = prompt("Please enter your age:");

// Verify the raw data in the console for debugging
console.log("Name received: " + userName);
console.log("Age received: " + userAge);
console.log("Data type: " + typeof(userAge));

// STEP 2: DATA PROCESSING 

// Convert the age string into a Number type for math comparisons
const ageNumber = Number(userAge);

//  STEP 3: LOGIC AND VALIDATION 

// Validation: check if the input is null (Cancel), empty, or not a number (NaN)
// We need to check 'userAge === null' first to avoid errors if the user cancels
if (userAge === null || userAge.trim() === "" || isNaN(ageNumber)) {
    
    // If input is invalid, show an error in the console
    console.error("Error: Please enter a valid age in numbers.");
    alert("Error: Please enter a valid age in numbers.");

} else if (ageNumber < 18) {
    
    // Logic for users under 18
    alert("Hello " + userName + ", you are a minor. Keep learning and enjoying coding!");
    console.log("Minor user detected.");

} else {
    
    // Logic for users 18 and older
    alert("Hello " + userName + ", you are an adult. Get ready for great opportunities in the world of programming!");
    console.log("Adult user detected.");
    
}