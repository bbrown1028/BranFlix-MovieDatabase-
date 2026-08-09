if (localStorage.getItem("loggedIn") === "true") {
    window.location.href = "movie.html"; //This checks if the user is already logged in by checking the value of "loggedIn" in localStorage. If it is set to "true", it redirects the user to the index.html or dashboard page, preventing them from accessing the login page again.
}

const email = document.getElementById("email");
const password = document.getElementById("password");
const loginButton = document.getElementById("loginButton");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");
const loginContainer = document.querySelector(".loginContainer"); 



togglePassword.addEventListener("click", handleTogglePassword); //This adds an event listener to the toggle password button. When the button is clicked, it calls the handleTogglePassword function to toggle the visibility of the password input field.

loginButton.addEventListener("click", handleLogin); //This adds an event listener to the login button. When the button is clicked, it calls the handleLogin function to process the login attempt.

password.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        handleLogin(); //This adds an event listener to the password input field. When the user presses the "Enter" key while focused on the password field, it calls the handleLogin function to process the login attempt.
    }
});

function handleLogin() {
    const emailValue = email.value.trim();//This trims the email input value to remove any leading or trailing whitespace and assigns it to the variable emailValue.

    const passwordValue = password.value.trim();//This trims the password input value to remove any leading or trailing whitespace and assigns it to the variable passwordValue.

    if (emailValue === "" || passwordValue === "") {
        message.textContent = "Please enter both email and password.";
        message.style.color = "red";
        return;
    } //This checks if either the emailValue or password is an empty string. If either of them is empty, it sets the text content of the message element to "Please enter both email and password." and changes the text color to red. Then, it returns from the function, preventing further execution.

    message.textContent = "Login successful!";
    message.style.color = "green"; //If both emailValue and password are not empty, it sets the text content of the message element to "Login successful!" and changes the text color to green.

    // This will store the login status in localStorage so that you can check it on other pages if needed.
    localStorage.setItem("loggedIn", "true");

    // Redirect to your movie dashboard after 1 second
    setTimeout(() => {
    window.location.href = "movie.html";
    }, 1000);

}




function handleTogglePassword() {
    if(password.type === "password")
     {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } //This changes the toggle button text to "Hide Password" and changes the type of the password input field to "text", making the password visible.

    else {
        password.type = "password";
        togglePassword.textContent = "Show ";
    }//This changes the toggle button text to "Show Password" and changes the type of the password input field back to "password", hiding the password.


} //This function toggles the visibility of the password input field. If the current type of the password input is "password", it changes it to "text" to show the password and updates the toggle button text to "Hide Password". If the current type is not "password", it changes it back to "password" to hide the password and updates the toggle button text to "Show Password".


