
// Reusable Toast Notification Function
function showToast(message) {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.innerText = message;
    toast.className = "show";

    setTimeout(function() {
        toast.className = toast.className.replace("show", "");
    }, 3000);
}


// Smooth Scrolling for Book Buttons
let bookButtons = document.querySelectorAll(".book-btn");

bookButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        let bookingSection = document.getElementById("booking");

        bookingSection.scrollIntoView({
            behavior: "smooth"
        });

        showToast("Redirecting to Ticket Booking!");

    });

});
