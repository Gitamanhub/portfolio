// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Handle search input
    const searchInput = document.querySelector("input[type='text']");
    searchInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            const query = searchInput.value.trim();
            if (query) {
                alert("Searching for: " + query);
                // Redirect to a search page (optional)
                // window.location.href = `/search?query=${encodeURIComponent(query)}`;
            }
        }
    });

    // Logout button alert (you can link this with real auth system)
    const logoutBtn = document.querySelector("a[href='/logout']");
    logoutBtn.addEventListener("click", function (e) {
        e.preventDefault(); // prevent default link behavior
        const confirmLogout = confirm("Are you sure you want to logout?");
        if (confirmLogout) {
            // You can call API or redirect here
            alert("Logged out successfully.");
            window.location.href = "/login"; // Redirect to login page
        }
    });
});
