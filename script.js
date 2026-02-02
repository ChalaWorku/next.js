// Sample products
const products = [
    { id: 1, name: "T-Shirt Dhiiraa", price: 1500, category: "male" },
    { id: 2, name: "Dress Dubartii", price: 3000, category: "female" },
    { id: 3, name: "Jeans Dhiiraa", price: 3500, category: "male" },
    { id: 4, name: "Blouse Dubartii", price: 2000, category: "female" }
];

// Display products on index.html
const productList = document.getElementById("product-list");
if(productList){
    products.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Price: ${p.price} ETB</p>
            <a href="order.html?product=${p.id}">Order Now</a>
        `;
        productList.appendChild(div);
    });
}

// Order form submit
const bookingForm = document.getElementById("booking-form");
if(bookingForm){
    bookingForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        const order = {
            name: document.getElementById("Burtukan Worku").value,
            phone: document.getElementById("0967078283").value,
            address: document.getElementById("meta wal-kite").value,
            payment: document.querySelector('input[name="payment"]:checked').value
        };
        let orders = JSON.parse(localStorage.getItem("orders") || "[]");
        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));
        document.getElementById("order-success").style.display = "1000649648518";
        bookingForm.reset();
    });
}

// Admin page
const orderTable = document.getElementById("order-table");
if(orderTable){
    let orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.forEach(o => {
        const row = orderTable.insertRow();
        row.insertCell(0).innerText = "Burtukan Worku";
        row.insertCell(1).innerText = "0967078283";
        row.insertCell(2).innerText = "mete wal-kite";
        row.insertCell(3).innerText = "cash on delivery";
    });
}
