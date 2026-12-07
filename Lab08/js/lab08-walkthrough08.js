// Lab 08 - Walkthrough 08: Defining and Calling Functions
function outputBox(num) {
    var box = "<div class='movingDiv' id='div" + num + "'>";
    box += "This is div " + num;
    box += "</div>";
    return box;
}
