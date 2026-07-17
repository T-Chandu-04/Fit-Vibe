const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/auth', authRoutes);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:5000');
});


    document.getElementById("bmi-form").addEventListener("submit", function(event) {
        event.preventDefault();
        
        // Get the user's input values
        var weight = parseFloat(document.getElementById("weight").value);
        var height = parseFloat(document.getElementById("height").value);

        // Ensure the inputs are valid
        if (!weight || !height || weight <= 0 || height <= 0) {
            alert("Please enter valid weight and height values.");
            return;
        }

        // Convert height from cm to meters
        height = height / 100;

        // Calculate BMI
        var bmi = weight / (height * height);

        // Display the result
        var resultText = document.getElementById("bmi-result");
        
        // Add the 'active' class to display the result
        resultText.classList.add("active");

        // Set the BMI result and display the corresponding message
        if (bmi < 18.5) {
            resultText.innerHTML = `Your BMI is ${bmi.toFixed(2)} (Underweight)`;
        } else if (bmi >= 18.5 && bmi < 24.9) {
            resultText.innerHTML = `Your BMI is ${bmi.toFixed(2)} (Normal weight)`;
        } else if (bmi >= 25 && bmi < 29.9) {
            resultText.innerHTML = `Your BMI is ${bmi.toFixed(2)} (Overweight)`;
        } else {
            resultText.innerHTML = `Your BMI is ${bmi.toFixed(2)} (Obesity)`;
        }
    });
