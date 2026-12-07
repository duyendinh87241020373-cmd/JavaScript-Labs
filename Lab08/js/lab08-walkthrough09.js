/* Lab 08 - Walkthrough 09: More Function Fun (Cart Calculation) */
function calculateTotal(price, quantity, tax) {
    return (price * quantity) + tax;
}

function outputCurrency(num) {
    return "$" + num.toFixed(2);
}
