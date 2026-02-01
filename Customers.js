let customers = JSON.parse(localStorage.getItem("customers")) || [];

const tableBody = document.getElementById("customerTable");
const searchInput = document.getElementById("searchInput");
const areaFilter = document.getElementById("areaFilter");

function addCustomer() {
    const customer = {
        name: name.value,
        area: area.value,
        phone: phone.value,
        brand: brand.value,
        milkType: milkType.value,
        delivery: delivery.value,
        startDate: startDate.value,
        pending: pending.value || 0,
        status: status.value
    };

    if (!customer.name || !customer.phone) {
        alert("Name and Phone required");
        return;
    }

    customers.push(customer);
    localStorage.setItem("customers", JSON.stringify(customers));

    clearForm();
    renderTable(customers);
}

function clearForm() {
    document.querySelectorAll(".add-customer input").forEach(i => i.value = "");
}

function renderTable(data) {
    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr><td colspan="9">No customers added</td></tr>
        `;
        return;
    }

    data.forEach(c => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><span class="status ${c.status}"></span></td>
            <td>${c.name}</td>
            <td>${c.area}</td>
            <td>${c.phone}</td>
            <td>${c.brand}</td>
            <td>${c.milkType}</td>
            <td>${c.delivery}</td>
            <td>${c.startDate}</td>
            <td>₹ ${c.pending}</td>
        `;
        tableBody.appendChild(row);
    });
}

function filterCustomers() {
    const search = searchInput.value.toLowerCase();
    const area = areaFilter.value.toLowerCase();

    const filtered = customers.filter(c =>
        (c.name.toLowerCase().includes(search) || c.phone.includes(search)) &&
        c.area.toLowerCase().includes(area)
    );

    renderTable(filtered);
}

searchInput.addEventListener("input", filterCustomers);
areaFilter.addEventListener("input", filterCustomers);

renderTable(customers);
