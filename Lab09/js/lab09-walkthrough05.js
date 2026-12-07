// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* Lab 09 - Walkthrough 05: DOM Timing with window load event */
window.addEventListener("load", function () {
    var divs = document.querySelectorAll(".movingDiv");
    for (var i = 0; i < divs.length; i++) {
        divs[i].style.cursor = "pointer";
        divs[i].addEventListener("mouseover", function () {
            this.style.backgroundColor = "#d1fae5";
        });
        divs[i].addEventListener("mouseout", function () {
            this.style.backgroundColor = "";
        });
        divs[i].addEventListener("click", function () {
            this.textContent = "Clicked (" + this.id + ")";
            this.style.borderColor = "#005b52";
        });
    }
});
