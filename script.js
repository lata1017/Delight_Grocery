// 🛒 Products Data
const products = [
  { name: "Apple", price: 30, image: "images/apple.jpg" },
  { name: "Atta", price: 120, image: "images/atta.jpg" },
  { name: "Banana", price: 40, image: "images/banana.jpg" },
  { name: "Biscuit", price: 20, image: "images/biscuit.jpg" },
  { name: "Bread", price: 25, image: "images/bread.jpg" },
  { name: "Cheese", price: 90, image: "images/cheese.jpg" },
  { name: "Chips", price: 20, image: "images/chips.jpg" },
  { name: "Curd", price: 30, image: "images/curd.jpg" },
  { name: "Haldi", price: 60, image: "images/haldi.jpg" },
  { name: "Juice", price: 45, image: "images/juice.jpg" },
  { name: "Lal Mirch", price: 55, image: "images/lalmirch.jpg" },
  { name: "Mango", price: 50, image: "images/mango.jpg" },
  { name: "Milk", price: 25, image: "images/milk.jpg" },
  { name: "Moong Dal", price: 70, image: "images/moong_dal.jpg" },
  { name: "Onion", price: 20, image: "images/onion.jpg" },
  { name: "Pav", price: 15, image: "images/pav.jpg" },
  { name: "Potato", price: 18, image: "images/potato.jpg" },
  { name: "Rice", price: 90, image: "images/rice.jpg" },
  { name: "Tomato", price: 22, image: "images/tomato.jpg" },
  { name: "Toor Dal", price: 95, image: "images/toor_dal.jpg" }
];

let cart = [];

const productList = document.getElementById("product-list");
const checkout = document.getElementById("checkout");
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

// 👉 Render Products
products.forEach((product, index) => {
  const div = document.createElement("div");
  div.classList.add("product-card");
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" width="100" height="100" />
    <h4>${product.name}</h4>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// 👉 Add to Cart
function addToCart(index) {
  const product = products[index];
  cart.push(product);
  renderCart();
}

// 👉 Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

// ✅ Render Cart with Order Form
function renderCart() {
  checkout.innerHTML = "";

  if (cart.length === 0) {
    return; // Hide entire section when cart is empty
  }

  checkout.innerHTML = "<h2>Place Your Order</h2>";

  let total = 0;
  const ul = document.createElement("ul");

  cart.forEach((item, i) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `${item.name} - ₹${item.price} <button onclick="removeFromCart(${i})">Remove</button>`;
    ul.appendChild(li);
  });

  checkout.appendChild(ul);
  checkout.innerHTML += `<h3>Total: ₹${total}</h3>`;

  // Order Form
  const formHTML = `
    <form id="orderForm">
      <input type="text" id="name" placeholder="Your Name" required /><br />
      <input type="tel" id="phone" placeholder="Phone Number" required /><br />
      <textarea id="address" placeholder="Delivery Address" required></textarea><br />
      <button type="submit">Place Order</button>
    </form>
  `;
  checkout.innerHTML += formHTML;

  // Handle Order Form Submit
  const orderForm = document.getElementById("orderForm");
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (name && phone && address) {
      alert(`✅ Thank you, ${name}! Your order has been placed successfully.`);
      cart = [];
      renderCart(); // Clear cart
    } else {
      alert("⚠️ Please fill all the fields.");
    }
  });
}

// 🤖 Chatbot
function sendMessage() {
  const input = userInput.value.trim();
  if (!input) return;

  const lower = input.toLowerCase();
  let response = "❓ Sorry, I didn't understand that.";

  if (lower.includes("offer")) {
    response = "🎉 Check out the top banner for exciting offers!";
  } else if (lower.includes("contact")) {
    response = "📧 Email us at support@delightgrocery.com";
  } else if (lower.includes("order") || lower.includes("cart")) {
    response = "🛒 Your order details are shown below the products.";
  } else if (lower.includes("hello") || lower.includes("hi")) {
    response = "👋 Hi! How can I help you today?";
  }

  chatBox.innerHTML += `<p><strong>You:</strong> ${input}</p>`;
  chatBox.innerHTML += `<p><strong>Bot:</strong> ${response}</p>`;
  userInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 🔁 Rotating Offers
const offers = [
  "🍎 Buy 1 Get 1 Free on Mangoes!",
  "🛍️ Flat ₹20 off on ₹500+ order!",
  "🚚 Free delivery on 1st order!",
  "🌾 Weekend Deal: 10% off on Rice & Dal!",
  "🍌 Upto 15% off on Fruits!"
];

let offerIndex = 0;
function rotateOffers() {
  document.getElementById("offers").innerText = offers[offerIndex];
  offerIndex = (offerIndex + 1) % offers.length;
}
setInterval(rotateOffers, 4000);
rotateOffers();

// 📱 Toggle mobile menu
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}
