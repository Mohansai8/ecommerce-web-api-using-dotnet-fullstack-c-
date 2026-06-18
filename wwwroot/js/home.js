const API_URL = "http://localhost:5145/api";

document.addEventListener("DOMContentLoaded", function () {

    const user = localStorage.getItem("userName");

    if (document.getElementById("user")) {
        document.getElementById("user").innerText = user;
    }

    loadProducts();
});

let allProducts = [];


async function loadProducts() {

    try {
        const res = await fetch(`${API_URL}/Product`);
        allProducts = await res.json();

        displayProducts(allProducts);

    } catch (err) {
        console.log(err);
        alert("Failed to load products");
    }
}


function displayProducts(products) {

    let html = "";

    products.forEach(p => {

        html += `
        <div class="card" data-category="${p.category}">

            <img src="${p.imageUrl}" alt="${p.name}">

            <h3>${p.name}</h3>

            <p>${p.description}</p>

            <div class="price">$${p.price}</div>

            <div class="btn-group">

                <button class="cart-btn"
                    onclick="addToCart(${p.productId}, '${p.name}', ${p.price})">
                    Add Cart
                </button>

                <button class="buy-btn"
                    onclick="buyNow(${p.productId}, '${p.name}', ${p.price})">
                    Buy Now
                </button>

            </div>

        </div>`;
    });

    document.getElementById("products").innerHTML = html;
}


async function searchProducts() {

    const keyword = document.getElementById("searchBox").value;

    if (keyword.trim() === "") {
        displayProducts(allProducts);
        return;
    }

    try {
        const res = await fetch(`${API_URL}/Product/search?keyword=${keyword}`);
        const products = await res.json();

        displayProducts(products);

    } catch (err) {
        console.log(err);
    }
}

function filterCategory(category) {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const cardCategory = card.getAttribute("data-category");

        if (category === "All" || cardCategory === category) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}
-
function logout() {

    localStorage.clear();
    window.location = "index.html";
}


function addToCart(id, name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({ id, name, price });
    if (existing) {
    alert("Already in cart");
    return;}
    

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart");
    let existing = cart.find(i => i.id === id);


    
}


function buyNow(id, name, price) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let newOrder = {
        items: [
            {
                id,
                name,
                price
            }
        ],
        date: new Date()
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));

    //alert("Order placed successfully!");

    
    window.location = "order.html";
}

