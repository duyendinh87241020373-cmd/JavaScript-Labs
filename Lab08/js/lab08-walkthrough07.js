/* Lab 08 - Walkthrough 07: Illustrating Array Usage */
var daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var months = ["January", "February", "March", "April", "May", "June"];

console.log("Days of week:", daysOfWeek);

document.write("<table border='1' cellspacing='0' cellpadding='6' style='margin: 16px auto; border-collapse: collapse;'>");
document.write("<tr class='total'>");
for (var i = 0; i < daysOfWeek.length; i++) {
    document.write("<th>" + daysOfWeek[i] + "</th>");
}
document.write("</tr>");

document.write("<tr class='normal'>");
for (var d = 1; d <= 7; d++) {
    document.write("<td>Day " + d + "</td>");
}
document.write("</tr>");
document.write("</table>");

document.write("<div class='box'>");
document.write("<h3>Array Methods Demo</h3>");
document.write("<p><strong>Total Days:</strong> " + daysOfWeek.length + "</p>");
document.write("<p><strong>First Half Months:</strong> " + months.join(", ") + "</p>");
document.write("</div>");
