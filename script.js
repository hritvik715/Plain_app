let apps = [];
let cart = [];
let currentUser = "";

// LOAD APPS FROM JSON
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    apps = data;
    displayApps();
  })
  .catch(err => console.log("Error:", err));


// LOGIN FUNCTION
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    currentUser = username;

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appPage").style.display = "block";

    document.getElementById("userDisplay").innerText = username;

    loadCart();
  } else {
    alert("Please enter username and password");
  }
}


// DISPLAY APP LIST
function displayApps() {
  const appList = document.getElementById("appList");
  appList.innerHTML = "";

  apps.forEach(app => {
    const div = document.createElement("div");
    div.className = "app-card";

    div.innerHTML = `
      <h3>${app.name}</h3>
      <p>Price: ₹${app.price}</p>
      <button onclick="addToCart(${app.id})">🛒 Add</button>
    `;

    appList.appendChild(div);
  });
}


// ADD TO CART (USER SPECIFIC)
function addToCart(id) {
  const selectedApp = apps.find(app => app.id === id);
  cart.push(selectedApp);

  saveCart();
  displayCart();
}


// SAVE CART IN LOCAL STORAGE
function saveCart() {
  localStorage.setItem("cart_" + currentUser, JSON.stringify(cart));
}


// LOAD CART FOR CURRENT USER
function loadCart() {
  const savedCart = localStorage.getItem("cart_" + currentUser);

  if (savedCart) {
    cart = JSON.parse(savedCart);
  } else {
    cart = [];
  }

  displayCart();
}


// DISPLAY CART
function displayCart() {
  const cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerText = `${item.name} - ₹${item.price}`;
    cartDiv.appendChild(div);
  });
}