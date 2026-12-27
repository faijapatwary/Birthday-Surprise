
function unlock() {

    // Get password from input field
    const password =
        document.getElementById("password").value;

    // Get message element
    const message =
        document.getElementById("message");


    // Check password
    if (password === "0131") {

        message.innerHTML =
            "Yay! Your surprise is waiting! 💗";

        message.style.color = "#8B6B5E";

        // Go to Memory Gallery page
        setTimeout(function() {
            window.location.href = "gallery.html";
        }, 1500);

    }

    else {

        message.innerHTML =
            "Oops! Wrong password. Try again! 🎀";

        message.style.color = "#D77B91";

    }

}
