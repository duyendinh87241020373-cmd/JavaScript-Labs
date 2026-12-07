/* Lab 09 - Walkthrough 04: Event Handling (click, mouseover, mouseout) */
var testButton = document.getElementById("testButton");
var mainImage = document.getElementById("mainImage");
var content = document.getElementById("content");

testButton.addEventListener("click", function () {
    if (mainImage.style.display === "none") {
        mainImage.style.display = "block";
        content.style.display = "block";
        testButton.textContent = "Hide";
    } else {
        mainImage.style.display = "none";
        content.style.display = "none";
        testButton.textContent = "Show";
    }
});

mainImage.addEventListener("mouseover", function () {
    this.style.boxShadow = "0 8px 24px rgba(0, 91, 82, 0.35)";
    this.style.opacity = "0.85";
    this.style.transition = "all 0.2s ease";
});

mainImage.addEventListener("mouseout", function () {
    this.style.boxShadow = "none";
    this.style.opacity = "1";
});
