
// Display a welcome message when the website loads
window.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to CloudSphere!");

    // Highlight the comparison table rows on hover
    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(function (row) {
        row.addEventListener("mouseenter", function () {
            row.style.cursor = "pointer";
        });
    });
});
