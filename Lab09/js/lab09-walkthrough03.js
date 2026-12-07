/* Lab 09 - Walkthrough 03: Creating, Appending, and Removing DOM Elements */
var iconList = document.getElementById("iconList");
var deleteTarget = document.getElementById("deleteThisOne");

if (deleteTarget && iconList) {
    iconList.removeChild(deleteTarget);
}

// Create a new feature list item dynamically
var newLi = document.createElement("li");
var colDiv = document.createElement("div");
colDiv.className = "col-md-3";

var centerDiv = document.createElement("div");
centerDiv.className = "center-icons";

var icon = document.createElement("i");
icon.className = "fa fa-users fa-3x";

var countDiv = document.createElement("div");
countDiv.className = "count-number";
countDiv.textContent = "1250";

var titleSpan = document.createElement("span");
titleSpan.className = "count-title";
titleSpan.textContent = "active students";

centerDiv.appendChild(icon);
centerDiv.appendChild(countDiv);
centerDiv.appendChild(titleSpan);
colDiv.appendChild(centerDiv);
newLi.appendChild(colDiv);
iconList.appendChild(newLi);
