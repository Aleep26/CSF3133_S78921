// Form Progress Bar (25% per filled field)
const fields = document.querySelectorAll(".form-field");
const progressBar = document.getElementById("progressBar");
const percentText = document.getElementById("percentText");
const readyMsg = document.getElementById("readyMsg");

function updateProgress() {
    let filled = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filled++;
        }
    });

    const percentage = filled * 25;
    progressBar.style.width = percentage + "%";
    percentText.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen for typing and dropdown selection changes
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Form Submission Handler
const signupForm = document.getElementById("signupForm");
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Welcome to KampusFit Club! Your membership application has been submitted.");
    signupForm.reset();
    updateProgress();
});

// Coach Contact Button Handler
const contactBtn = document.getElementById("contactBtn");
contactBtn.addEventListener("click", function () {
    alert("Contact Coach Amirul at amirul.coach@kampusfit.umt.edu.my");
});