const API_URL = "http://localhost:5145/api";

async function register(event) {
    event.preventDefault();

    const response = await fetch(`${API_URL}/Auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("regName").value,
            email: document.getElementById("regEmail").value,
            password: document.getElementById("regPassword").value,
            
        })
    });

    if (response.ok) {
        alert("Registered Successfully! Now login.");
    } else {
        alert("Registration Failed");
    }
}

async function login() {

    try {
        const res = await fetch(`${API_URL}/Auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: document.getElementById("loginEmail").value,
                password: document.getElementById("loginPassword").value
            })
        });

        console.log("Status:", res.status);

        if (!res.ok) {
            alert("Login failed");
            return;
        }

        const data = await res.json();
        console.log(data);

        localStorage.setItem("userId", data.id);
        localStorage.setItem("userName", data.name);

        window.location = "home.html";

    } catch (err) {
        console.log("Error:", err);
        alert("API not reachable");
    }
}