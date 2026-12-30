const form = document.getElementById("registrationForm");

function showError(fieldId, message) {
    document.getElementById(fieldId + "Error").textContent = message;
}

function clearErrors() {
    const errorMessages = document.querySelectorAll(".error");
    errorMessages.forEach(function (item) {
        item.textContent = "";
    });

    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    formMessage.className = "form-message";
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const studentName = document.getElementById("studentName").value.trim();
    const registerNumber = document.getElementById("registerNumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    let isValid = true;

    if (studentName === "") {
        showError("studentName", "Student name is required.");
        isValid = false;
    } else if (studentName.length < 3) {
        showError("studentName", "Name must contain at least 3 characters.");
        isValid = false;
    }

    if (registerNumber === "") {
        showError("registerNumber", "Register number is required.");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        showError("email", "Email address is required.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("email", "Enter a valid email address.");
        isValid = false;
    }

    if (mobile === "") {
        showError("mobile", "Mobile number is required.");
        isValid = false;
    } else if (!/^[0-9]{10}$/.test(mobile)) {
        showError("mobile", "Mobile number must contain exactly 10 digits.");
        isValid = false;
    }

    if (department === "") {
        showError("department", "Please select your department.");
        isValid = false;
    }

    if (!gender) {
        showError("gender", "Please select your gender.");
        isValid = false;
    }

    if (password === "") {
        showError("password", "Password is required.");
        isValid = false;
    } else if (password.length < 8) {
        showError("password", "Password must contain at least 8 characters.");
        isValid = false;
    }

    if (confirmPassword === "") {
        showError("confirmPassword", "Please confirm your password.");
        isValid = false;
    } else if (password !== confirmPassword) {
        showError("confirmPassword", "Passwords do not match.");
        isValid = false;
    }

    const formMessage = document.getElementById("formMessage");

    if (isValid) {
        formMessage.textContent = "Registration Successful!";
        formMessage.className = "form-message success";
    } else {
        formMessage.textContent = "Please correct the errors above.";
        formMessage.className = "form-message failure";
    }
});

form.addEventListener("reset", function () {
    // Wait until the browser clears the form, then clear all messages.
    setTimeout(clearErrors, 0);
});
