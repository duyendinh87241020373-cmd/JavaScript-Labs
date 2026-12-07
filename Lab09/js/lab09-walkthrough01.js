/* Lab 09 - Walkthrough 01: DOM Selection and Manipulation */
var msgArea = document.getElementById("msgArea");
var pageTitle = document.getElementById("pageTitle");
var paragraphs = document.getElementsByTagName("p");
var countNumbers = document.getElementsByClassName("count-number");
var buttons = document.querySelectorAll("#stories button");

pageTitle.innerHTML = "DOM Manipulation — Lab 09";
pageTitle.style.color = "#005b52";

var summary = "DOM Summary:\n";
summary += "- Total <p> elements: " + paragraphs.length + "\n";
summary += "- Total .count-number items: " + countNumbers.length + "\n";
summary += "- Total story buttons: " + buttons.length + "\n";
for (var i = 0; i < countNumbers.length; i++) {
    countNumbers[i].style.color = "#0284c7";
}

msgArea.value = summary;
