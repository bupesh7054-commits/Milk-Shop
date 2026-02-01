// ====== DASHBOARD CORE ======
document.addEventListener("DOMContentLoaded", () => {
    loadSection("dashboard");
    setActive("dashboard-link");
});

// ====== NAVIGATION HANDLER ======
function loadSection(section) {
    const sections = document.querySelectorAll(".content-section");
    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(section).classList.add("active");

    // fake server calls
    if (section === "dashboard") loadDashboardData();
    if (section === "cards") loadCardDetails();
    if (section === "sales") loadSalesData();
}

function setActive(linkId) {
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });
    document.getElementById(linkId).classList.add("active");
}

// ====== DASHBOARD DATA ======
function loadDashboardData() {
    document.getElementById("totalOrders").innerText = "1,248";
    document.getElementById("dailyRevenue").innerText = "₹ 48,900";
    document.getElementById("customers").innerText = "326";
}

// ====== CARD DETAILS ======
function loadCardDetails() {
    const cardList = document.getElementById("cardList");
    cardList.innerHTML = "";

    const cards = [
        { name: "Visa", number: "**** 4521", status: "Active" },
        { name: "MasterCard", number: "**** 8392", status: "Active" },
        { name: "UPI", number: "svg@upi", status: "Linked" }
    ];

    cards.forEach(card => {
        const div = document.createElement("div");
        div.className = "card-box";
        div.innerHTML = `
            <h4>${card.name}</h4>
            <p>${card.number}</p>
            <span>${card.status}</span>
        `;
        cardList.appendChild(div);
    });
}

// ====== SALES DATA ======
function loadSalesData() {
    const salesTable = document.getElementById("salesTable");
    salesTable.innerHTML = "";

    const sales = [
        { date: "23 Dec", liters: 120, amount: 6000 },
        { date: "22 Dec", liters: 98, amount: 4900 },
        { date: "21 Dec", liters: 140, amount: 7000 }
    ];

    sales.forEach(sale => {
        const row = `
            <tr>
                <td>${sale.date}</td>
                <td>${sale.liters} L</td>
                <td>₹ ${sale.amount}</td>
            </tr>
        `;
        salesTable.innerHTML += row;
    });
}

// ====== LOGOUT ======
function logout() {
    alert("Logged out successfully");
    window.location.href = "MilkLoginpage.html";
}
