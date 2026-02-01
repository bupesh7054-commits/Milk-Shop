const milkData = {
    aavin: [
        { name: "Aavin Blue 200ml", rate: "₹"+10},
        { name: "Aavin Blue 500ml", rate: "₹"+22 },
        { name: "Aavin Green 500ml", rate: "₹"+24 },
        { name: "Aavin Orange 200ml", rate: "₹"+10},
        { name: "Aavin Orange 1000ml", rate: "₹"+60},
    ],
    chackra: [
        { name: "Chackra 250ml", rate: "₹"+13 },
        { name: "Chackra Premium 500ml", rate: "₹"+38 },
        { name: "Chackra Curd 180ml", rate: "₹"+10 },
        { name: "Chackra Curd 500ml", rate: "₹"+38 },
        { name: "Chackra Premium 1000ml", rate: "₹"+75 }
    ]
};

function loadBrand(brand) {
    const tbody = document.querySelector("#salesTable tbody");
    tbody.innerHTML = "";

    milkData[brand].forEach(milk => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${milk.name}</td>
            <td>${milk.rate}</td>
            <td><input type="number" min="0" value="0"
                oninput="calculateRow(this, ${milk.rate})"></td>
            <td class="rowTotal">0</td>
        `;
        tbody.appendChild(row);
    });

    document.getElementById("grandTotal").innerText = 0;
}

function calculateRow(input, rate) {
    const qty = Number(input.value);
    const row = input.closest("tr");
    row.querySelector(".rowTotal").innerText = qty * rate;
    calculateGrandTotal();
}

function calculateGrandTotal() {
    let total = 0;
    document.querySelectorAll(".rowTotal").forEach(cell => {
        total += Number(cell.innerText);
    });
    document.getElementById("grandTotal").innerText = total;
}

function saveSales() {
    const date = document.getElementById("saleDate").value;
    if (!date) {
        alert("Please select date");
        return;
    }

    const total = document.getElementById("grandTotal").innerText;
    const history = JSON.parse(localStorage.getItem("milkSales")) || [];

    history.push({ date, total });
    localStorage.setItem("milkSales", JSON.stringify(history));

    displayHistory();
    alert("Sales saved successfully ✅");
}

function displayHistory() {
    const historyDiv = document.getElementById("history");
    const history = JSON.parse(localStorage.getItem("milkSales")) || [];

    historyDiv.innerHTML = history.map(h =>
        `<p>📅 ${h.date} — ₹ ${h.total}</p>`
    ).join("");
}

displayHistory();
