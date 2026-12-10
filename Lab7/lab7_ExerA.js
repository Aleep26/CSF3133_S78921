// Slideshow
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";

    // Call this function again after 3 seconds
    setTimeout(showSlides, 3000);
}

// Initialize the slideshow
showSlides();

// Progress Bar
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const message = document.getElementById("message");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

// Update bar width, percentage text, message and button state
function updateProgress() {
    bar.style.width = progress + "%"; 
    percent.textContent = progress + "%";
    if (progress >= 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        message.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {   
        progress += 10;
        updateProgress();
    }
});

// Reset button returns everything to the start
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

// FAQ
const buttons = document.querySelectorAll(".collapsible"); 
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;  
        if (!panel) return;
        if (panel.style.display === "block") {           
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});