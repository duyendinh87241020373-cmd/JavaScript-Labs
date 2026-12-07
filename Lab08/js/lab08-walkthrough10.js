/* Lab 08 - Walkthrough 10: Using Objects */
function OrderItem(title, price, quantity) {
    this.title = title;
    this.price = price;
    this.quantity = quantity;
    this.total = function () {
        return this.price * this.quantity;
    };
}

var cart = [
    new OrderItem("Kem chong nang UV", 320000, 2),
    new OrderItem("Son moi Velvet Matte", 245000, 1),
    new OrderItem("Sua rua mat diu nhe", 185000, 3)
];

var grandTotal = 0;
for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    grandTotal += item.total();
    document.write("<div class='box'>");
    document.write("<h3>" + item.title + "</h3>");
    document.write("<p>Price: " + item.price.toLocaleString("vi-VN") + " VND</p>");
    document.write("<p>Quantity: " + item.quantity + "</p>");
    document.write("<p><strong>Subtotal: " + item.total().toLocaleString("vi-VN") + " VND</strong></p>");
    document.write("</div>");
}

document.write("<div class='box'><h3>Grand Total: " + grandTotal.toLocaleString("vi-VN") + " VND</h3></div>");
