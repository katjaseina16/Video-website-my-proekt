
// Select navigation buttons

const navButtons = document.querySelectorAll(".nav-button");

// Get current page name

const currentPage = window.location.pathname.split("/").pop();

// Highlight active navigation button

navButtons.forEach(button => {

    const linkPage = button.getAttribute("href");

    if (linkPage === currentPage) {
        button.classList.add("active");
    }

});

// Check Messenger link

const messengerLink = document.querySelector(
    '.contact-value[href="YOUR_MESSENGER_LINK"]'
);

if (messengerLink) {

    messengerLink.addEventListener("click", function(event) {

        if (this.getAttribute("href") === "YOUR_MESSENGER_LINK") {
            event.preventDefault();

            alert("Please add your Facebook Messenger link.");
        }

    });

}
