// Select logout button
const logoutButton = document.getElementById("logoutBtn");

// Handle logout
if (logoutButton) {

    logoutButton.addEventListener("click", function(event) {

        event.preventDefault();

        // Ask for confirmation
        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            // Clear student login session
            sessionStorage.removeItem("loggedInStudent");

            // Redirect to login page
            window.location.href = "login.html";

        }

    });

}