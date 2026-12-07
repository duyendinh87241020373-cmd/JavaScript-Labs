/* Lab 09 - Walkthrough 07: Form Events and Input Highlighting */
function setBackground(e) {
    if (e.type === "focus") {
        e.target.style.backgroundColor = "#fef9c3";
    } else if (e.type === "blur") {
        if (e.target.value.trim() === "") {
            e.target.classList.add("required");
        } else {
            e.target.classList.remove("required");
            e.target.style.backgroundColor = "#ffffff";
        }
    }
}

window.addEventListener("load", function () {
    var form = document.forms["sampleForm"];
    if (!form) return;

    var inputs = form.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener("focus", setBackground);
        inputs[i].addEventListener("blur", setBackground);
    }

    form.addEventListener("submit", function (e) {
        var hasEmpty = false;
        for (var i = 0; i < inputs.length; i++) {
            if (inputs[i].value.trim() === "") {
                inputs[i].classList.add("required");
                hasEmpty = true;
            }
        }
        if (hasEmpty) {
            e.preventDefault();
            alert("Please fill in all required registration fields.");
        } else {
            e.preventDefault();
            alert("Registration form submitted successfully!");
        }
    });
});
