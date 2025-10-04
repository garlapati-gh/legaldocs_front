document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the form from actually submitting to a server
    event.preventDefault();

    // Get values from the input fields
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple validation to check if fields are not empty
    if (email === "" || password === "") {
        alert("Please fill in both email and password.");
    } else {
        // This is where you would normally send data to a server.
        // For this example, we'll just log it to the console and show an alert.
        console.log("Login attempt with:");
        console.log("Email:", email);
        console.log("Password:", password);
        
        alert(`Login button clicked for user: ${email}`);
    }
});