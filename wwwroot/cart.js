function viewCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const container = document.getElementById("cart-container");
    const totalBox = document.getElementById("total");

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p class='empty'>Cart is empty</p>";
        totalBox.innerHTML = "";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            

            <div class="cart-details">
            
                <h3>${item.name}</h3>
                <p class="price">$${item.price}</p>
            </div>
        `;

        container.appendChild(div);
    });

    totalBox.innerHTML = "Total: $" + total;
}

viewCart();
function placeOrder() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        items: cart,
        date: new Date()
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order placed successfully!");
    window.location = "orders.html";
}
function clearCart() {
    localStorage.removeItem("cart");
    alert("Cart cleared successfully!");
    
    if (window.location.pathname.includes("cart")) {
        location.reload();
    }
}