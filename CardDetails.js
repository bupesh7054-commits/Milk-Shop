function calculateTotal(){
    let total = 0;
    const items = document.querySelectorAll(".item");
    const qtys  = document.querySelectorAll(".qty");

    items.forEach((item, index) => {
        if(item.checked){
            const price = Number(item.dataset.price);
            const qty = Number(qtys[index].value || 0);
            total += price * qty;
        }
    });

    document.getElementById("total").innerText = total;
}

/* Enable qty only when checked */
document.querySelectorAll(".item").forEach((item, index) => {
    const qty = document.querySelectorAll(".qty")[index];
    qty.disabled = true;

    item.addEventListener("change", () => {
        if(item.checked){
            qty.disabled = false;
            qty.focus();
        }else{
            qty.disabled = true;
            qty.value = "";
            calculateTotal();
        }
    });
});