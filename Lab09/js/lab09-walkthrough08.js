/* Lab 09 - Walkthrough 08: Form Validation with Error Panel */
window.addEventListener("load", function () {
    var form = document.getElementById("sampleForm");
    var errorBox = document.getElementById("errors");
    if (!form || !errorBox) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var nameInput = document.getElementById("name");
        var phoneInput = document.getElementById("phone");
        var emailInput = document.getElementById("email");
        var passInput = document.getElementById("pass");

        var errors = [];
        var fields = [nameInput, phoneInput, emailInput, passInput];
        for (var i = 0; i < fields.length; i++) {
            fields[i].classList.remove("required");
        }

        if (nameInput.value.trim() === "") {
            errors.push("Name cannot be empty.");
            nameInput.classList.add("required");
        }
        if (!/^[0-9+\-\s]{9,15}$/.test(phoneInput.value.trim())) {
            errors.push("Phone must contain 9 to 15 digits.");
            phoneInput.classList.add("required");
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
            errors.push("Please enter a valid email address.");
            emailInput.classList.add("required");
        }
        if (passInput.value.length < 6) {
            errors.push("Password must be at least 6 characters.");
            passInput.classList.add("required");
        }

        if (errors.length > 0) {
            errorBox.style.color = "#b91c1c";
            errorBox.style.backgroundColor = "#fee2e2";
            errorBox.style.border = "1px solid #ef4444";
            errorBox.style.padding = "12px 16px";
            errorBox.style.margin = "12px auto";
            errorBox.style.maxWidth = "340px";
            errorBox.style.borderRadius = "8px";
            errorBox.innerHTML = "<strong>Validation Errors:</strong><ul><li>" + errors.join("</li><li>") + "</li></ul>";
        } else {
            errorBox.style.color = "#065f46";
            errorBox.style.backgroundColor = "#d1fae5";
            errorBox.style.border = "1px solid #10b981";
            errorBox.style.padding = "12px 16px";
            errorBox.style.margin = "12px auto";
            errorBox.style.maxWidth = "340px";
            errorBox.style.borderRadius = "8px";
            errorBox.innerHTML = "<strong>Success!</strong> Registration data is valid for " + nameInput.value.trim() + ".";
        }
    });
});
