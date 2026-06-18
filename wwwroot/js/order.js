function loadOrders() {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    const container = document.getElementById("orders-container");
    container.innerHTML = "";

    if (orders.length === 0) {
        container.innerHTML = "<p style='text-align:center;'>No orders found</p>";
        return;
    }

    orders.forEach((order, index) => {

        let total = 0;

        const orderDiv = document.createElement("div");
        orderDiv.classList.add("order-card");

        let itemsHtml = "";

        order.items.forEach(item => {
            total += item.price;

            itemsHtml += `
                <div class="order-item">
                    <span>${item.name}</span>
                    <span>$${item.price}</span>
                </div>
            `;
        });

        orderDiv.innerHTML = `
            <div class="order-title">Order #${index + 1}</div>
            ${itemsHtml}
            <div class="total">Total: $${total}</div>
        `;

        container.appendChild(orderDiv);
    });
}
function clearOrders() {
    localStorage.removeItem("orders");
    alert("Orders cleared successfully!");

    if (window.location.pathname.includes("orders")) {
        location.reload();
    }
}

loadOrders();