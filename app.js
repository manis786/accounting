const showSweetAlert = (icon, title, text) => {
    // The Swal.fire call returns a Promise
    return Swal.fire({
        icon: icon,
        title: title,
        text: text,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 900,
        timerProgressBar: true,
        background: '#2d3748',
        color: '#e2e8f0'
    });
    // NOTE: Returning the Promise is crucial for chaining the .then()
};

const loginButton = document.getElementById('loginButton');

loginButton.addEventListener("click", () => {
    console.log("Login button clicked");

    // 1. Call the function, which returns the Promise
    showSweetAlert('success', 'Login Successful', 'You have been logged in successfully!')
        // 2. Attach the .then() handler to the returned Promise
        .then(() => {
            // 3. This code runs ONLY after the alert is dismissed (timer finishes)
            window.location.href = "dashboard/dashboard.html";
        });
});