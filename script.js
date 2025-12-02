// Auto load cart data
if (window.location.pathname.includes("cart.html")) {
    const item = JSON.parse(localStorage.getItem("cartItem"));

    document.getElementById("cartName").textContent = item.name;
    document.getElementById("cartPrice").textContent = item.price;
    document.getElementById("totalPrice").textContent = item.price;
    document.getElementById("cartImage").src = item.image;

    let qty = 1;

    window.increaseQty = function () {
        qty++;
        updateTotal();
    };

    window.decreaseQty = function () {
        if (qty > 1) qty--;
        updateTotal();
    };

    function updateTotal() {
        document.getElementById("qty").textContent = qty;
        document.getElementById("cartPrice").textContent = item.price * qty;
        document.getElementById("totalPrice").textContent = item.price * qty;
    }
}
