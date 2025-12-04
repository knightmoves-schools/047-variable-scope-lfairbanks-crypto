// Global variable
let distanceInMiles = 100;

// Function to calculate estimated arrival time
function estimatedArrivalTime() {
    // Local variable
    let milesPerHour = 50;
    
    // Return distance divided by speed
    return distanceInMiles / milesPerHour;
}

// Assign the result to the HTML element
document.getElementById('result').innerHTML = estimatedArrivalTime();
