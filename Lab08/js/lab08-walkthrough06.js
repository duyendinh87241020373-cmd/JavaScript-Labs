/* Lab 08 - Walkthrough 06: Illustrating Object Usage (Date, String, Math, Custom Object) */
var today = new Date();
var message = "JavaScript Language Foundations — Lab 08";
var sampleProduct = {
    name: "Tai nghe Bluetooth Pro",
    price: 590000,
    discount: 0.15,
    getFinalPrice: function () {
        return Math.round(this.price * (1 - this.discount));
    }
};

console.log("Today:", today.toDateString());
console.log("Message length:", message.length);
console.log("Sample product:", sampleProduct);

document.write("<div class='box'>");
document.write("<h3>Built-in &amp; Custom Objects</h3>");
document.write("<p><strong>Current Date:</strong> " + today.toLocaleDateString("vi-VN") + "</p>");
document.write("<p><strong>String Uppercase:</strong> " + message.toUpperCase() + "</p>");
document.write("<p><strong>String Length:</strong> " + message.length + " characters</p>");
document.write("<p><strong>Math.PI (2 decimals):</strong> " + Math.PI.toFixed(2) + "</p>");
document.write("<hr>");
document.write("<p><strong>Product:</strong> " + sampleProduct.name + "</p>");
document.write("<p><strong>Original Price:</strong> " + sampleProduct.price.toLocaleString("vi-VN") + " VND</p>");
document.write("<p><strong>Final Price (-15%):</strong> " + sampleProduct.getFinalPrice().toLocaleString("vi-VN") + " VND</p>");
document.write("</div>");
