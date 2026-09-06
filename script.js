const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const message = document.getElementById("message").value.trim();

    // Error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const mobileError = document.getElementById("mobileError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    mobileError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;


    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }


    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } 
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }


    // Mobile validation
    const mobilePattern = /^[0-9]{10}$/;

    if (mobile === "") {
        mobileError.textContent = "Please enter your mobile number.";
        isValid = false;
    } 
    else if (!mobilePattern.test(mobile)) {
        mobileError.textContent = "Mobile number must contain 10 digits.";
        isValid = false;
    }


    // Message validation
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } 
    else if (message.length < 10) {
        messageError.textContent = "Message must contain at least 10 characters.";
        isValid = false;
    }


    // Successful submission
    if (isValid) {
        successMessage.textContent = "Form submitted successfully!";
        form.reset();
    }

});