/* Lab 09 - Walkthrough 02: DOM Events on Buttons */
var msgArea = document.getElementById("msgArea");
var buttons = document.querySelectorAll("#stories button");

for (var i = 0; i < buttons.length; i++) {
    (function (index) {
        buttons[index].addEventListener("click", function () {
            var card = this.closest(".col-md-4");
            var img = card.querySelector("img");
            var text = card.querySelector("p").textContent.trim();

            msgArea.value = "Selected Story #" + (index + 1) + "\nImage: " + img.getAttribute("src") + "\nDetails: " + text;

            var allCards = document.querySelectorAll("#stories .col-md-4");
            for (var j = 0; j < allCards.length; j++) {
                allCards[j].style.backgroundColor = "";
            }
            card.style.backgroundColor = "#ecfdf5";
        });
    })(i);
}
