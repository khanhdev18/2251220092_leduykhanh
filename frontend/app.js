const API = "http://localhost:5000/api";

// ================= NAV =================
function showPage(page) {
  menuPage.style.display = "none";
  orderPage.style.display = "none";
  statsPage.style.display = "none";

  if (page === "menu") menuPage.style.display = "block";
  if (page === "orders") orderPage.style.display = "block";
  if (page === "stats") {
    statsPage.style.display = "block";
    drawChart();
  }
}

// ================= MENU =================
function loadMenu() {
  fetch(API + "/menu")
    .then(r => r.json())
    .then(data => {
      menuTable.innerHTML = "";
      data.forEach(m => {
        menuTable.innerHTML += `
          <tr>
            <td>${m.name}</td>
            <td>${m.price}</td>
            <td>
              <button onclick="deleteMenu(${m.id})">Xóa</button>
            </td>
          </tr>
        `;
      });
    });
}

function addMenu() {
  fetch(API + "/menu", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ name: name.value, price: price.value })
  }).then(loadMenu);
}

function deleteMenu(id) {
  fetch(API + "/menu/" + id, { method: "DELETE" })
    .then(loadMenu);
}

// ================= ORDERS =================
let orders = [];

function createOrder() {
  const total = Math.floor(Math.random() * 200000);
  orders.push({ id: Date.now(), total });
  loadOrders();
}

function loadOrders() {
  orderList.innerHTML = "";
  orders.forEach(o => {
    orderList.innerHTML += `<li>Đơn #${o.id} - ${o.total} VND</li>`;
  });
}

// ================= CHART =================
function drawChart() {
  const ctx = document.getElementById("chart");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: orders.map(o => o.id),
      datasets: [{
        label: "Doanh thu",
        data: orders.map(o => o.total)
      }]
    }
  });
}

// ================= AUTH =================
function logout() {
  localStorage.removeItem("token");
  location = "index.html";
}