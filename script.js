// ======================================
// LA BRISA FOOD - MENU COMPLET
// ======================================

const menu = [

    // PIZZA
    {name:"Pizza Margarita", category:"Pizza", price:25, image:"images/pizza.jpg"},
    {name:"Pizza Thon", category:"Pizza", price:35, image:"images/pizza.jpg"},
    {name:"Pizza Dinde", category:"Pizza", price:40, image:"images/pizza.jpg"},
    {name:"Pizza Végétarienne", category:"Pizza", price:30, image:"images/pizza.jpg"},
    {name:"Pizza Viande Hachée", category:"Pizza", price:40, image:"images/pizza.jpg"},
    {name:"Pizza 4 Saisons", category:"Pizza", price:50, image:"images/pizza.jpg"},
    {name:"Pizza 4 Fromages", category:"Pizza", price:45, image:"images/pizza.jpg"},
    {name:"Pizza Fruits de Mer", category:"Pizza", price:52, image:"images/pizza.jpg"},
    {name:"Pizza La Brisa", category:"Pizza", price:55, image:"images/pizza.jpg"},

    // TACOS
    {name:"Tacos Dinde", category:"Tacos", price:33, image:"images/tacos.jpg"},
    {name:"Tacos Viande Hachée", category:"Tacos", price:36, image:"images/tacos.jpg"},
    {name:"Tacos Mixte", category:"Tacos", price:37, image:"images/tacos.jpg"},
    {name:"Tacos Nuggets", category:"Tacos", price:35, image:"images/tacos.jpg"},
    {name:"Tacos Gratiné", category:"Tacos", price:40, image:"images/tacos.jpg"},
    {name:"Tacos La Brisa", category:"Tacos", price:55, image:"images/tacos.jpg"},

    // PANINI
    {name:"Panini Thon", category:"Panini", price:20, image:"images/panini.jpg"},
    {name:"Panini Dinde", category:"Panini", price:23, image:"images/panini.jpg"},
    {name:"Panini Viande Hachée", category:"Panini", price:25, image:"images/panini.jpg"},
    {name:"Panini Crispy", category:"Panini", price:27, image:"images/panini.jpg"},
    {name:"Panini Fruits de Mer", category:"Panini", price:30, image:"images/panini.jpg"},
    {name:"Panini Mixte", category:"Panini", price:27, image:"images/panini.jpg"},

    // SANDWICHS
    {name:"Sandwich Thon", category:"Sandwichs", price:20, image:"images/sandwich.jpg"},
    {name:"Sandwich Dinde", category:"Sandwichs", price:22, image:"images/sandwich.jpg"},
    {name:"Sandwich Mixte", category:"Sandwichs", price:25, image:"images/sandwich.jpg"},
    {name:"Sandwich Viande Hachée", category:"Sandwichs", price:24, image:"images/sandwich.jpg"},

    // BURRITO
    {name:"Burrito Dinde", category:"Burrito", price:35, image:"images/burrito.jpg"},
    {name:"Burrito Viande Hachée", category:"Burrito", price:37, image:"images/burrito.jpg"},
    {name:"Burrito Mixte", category:"Burrito", price:40, image:"images/burrito.jpg"},

    // WRAP
    {name:"Wrap Chicken", category:"Wrap", price:35, image:"images/wrap.jpg"},
    {name:"Wrap Viande Hachée", category:"Wrap", price:37, image:"images/wrap.jpg"},
    {name:"Wrap Mixte", category:"Wrap", price:40, image:"images/wrap.jpg"},

    // DURUM
    {name:"Durum Chicken", category:"Durum", price:35, image:"images/durum.jpg"},
    {name:"Durum Viande Hachée", category:"Durum", price:37, image:"images/durum.jpg"},
    {name:"Durum Mixte", category:"Durum", price:40, image:"images/durum.jpg"},

    // BURGERS
    {name:"Burger Eggs", category:"Burgers", price:35, image:"images/burger.jpg"},
    {name:"King Burger", category:"Burgers", price:45, image:"images/burger.jpg"},

    // LES PATES
    {name:"Spaghetti BOLOGNECE", category:"Les Pâtes", price:39, image:"images/pates.jpg"},
    {name:"Spaghetti Sauce Fromage", category:"Les Pâtes", price:39, image:"images/pates.jpg"},
    {name:"Tagliatelle BOLOGNECE", category:"Les Pâtes", price:39, image:"images/pates.jpg"},
    {name:"Tagliatelle Sauce Fromage", category:"Les Pâtes", price:39, image:"images/pates.jpg"},

    // PASTICCIO
    {name:"Pasticcio Dinde", category:"Pasticcio", price:35, image:"images/pasticcio.jpg"},
    {name:"Pasticcio Viande Hachée", category:"Pasticcio", price:35, image:"images/pasticcio.jpg"},
    {name:"Pasticcio Mixte", category:"Pasticcio", price:35, image:"images/pasticcio.jpg"},

    // GRATINS
    {name:"Gratin Dinde", category:"Les Gratins", price:30, image:"images/gratin.jpg"},
    {name:"Gratin Viande Hachée", category:"Les Gratins", price:35, image:"images/gratin.jpg"},
    {name:"Gratin Mixte", category:"Les Gratins", price:35, image:"images/gratin.jpg"},

    // SALADES
    {name:"Salade Marocaine", category:"Salades", price:22, image:"images/salade.jpg"},
    {name:"Salade Niçoise", category:"Salades", price:30, image:"images/salade.jpg"},
    {name:"Salade Sport", category:"Salades", price:30, image:"images/salade.jpg"},
    {name:"Salade Fruits de Mer", category:"Salades", price:45, image:"images/salade.jpg"},
    {name:"Salade La Brisa", category:"Salades", price:50, image:"images/salade.jpg"},

    // BROCHETTES
    {name:"Brochette Dinde", category:"Brochettes", price:50, image:"images/brochette.jpg"},
    {name:"Brochette Viande Hachée", category:"Brochettes", price:50, image:"images/brochette.jpg"},
    {name:"Mixte Grillé", category:"Brochettes", price:60, image:"images/brochette.jpg"},
    {name:"Emincé de Poulet aux Champignons", category:"Brochettes", price:50, image:"images/brochette.jpg"},

    // FTOUR LA BRISA
    {name:"Ftour Complet", category:"Ftour La Brisa", price:30, image:"images/ftour.jpg"},

    // BOISSONS
    {name:"Orange", category:"Boissons", price:15, image:"images/boisson.jpg"},
    {name:"Banana", category:"Boissons", price:18, image:"images/boisson.jpg"},
    {name:"Pomme", category:"Boissons", price:18, image:"images/boisson.jpg"},
    {name:"Avocat", category:"Boissons", price:22, image:"images/boisson.jpg"},
    {name:"Mangue", category:"Boissons", price:25, image:"images/boisson.jpg"},
    {name:"Ananas", category:"Boissons", price:25, image:"images/boisson.jpg"},
    {name:"La Brisa", category:"Boissons", price:40, image:"images/boisson.jpg"}

];

// ======================================
// SHOPPING CART
// ======================================

let cart = [];

const categories = [
    "Tout",
    ...new Set(menu.map(item => item.category))
];

// ======================================
// SHOW CATEGORIES
// ======================================

function showCategories() {

    const container = document.getElementById("categories");

    container.innerHTML = categories.map((category, index) => `
        <button
            class="category-btn ${index === 0 ? "active" : ""}"
            onclick="filterMenu('${category}', this)">
            ${category}
        </button>
    `).join("");

}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts(products) {

    const container = document.getElementById("products");

    container.innerHTML = products.map(item => {

        const index = menu.indexOf(item);

        return `
            <div class="product-card">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.style.display='none'">

                <div class="product-info">

                    <h3>${item.name}</h3>

                    <p class="price">
                        ${item.price} DH
                    </p>

                    <button
                        class="add-btn"
                        onclick="addToCart(${index})">
                        + Ajouter au panier
                    </button>

                </div>
            </div>
        `;

    }).join("");

}

// ======================================
// FILTER MENU
// ======================================

function filterMenu(category, button) {

    document.querySelectorAll(".category-btn")
        .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    if (category === "Tout") {

        displayProducts(menu);

    } else {

        const filtered = menu.filter(
            item => item.category === category
        );

        displayProducts(filtered);

    }

}

// ======================================
// ADD TO CART
// ======================================

function addToCart(index) {

    const product = menu[index];

    const existing = cart.find(
        item => item.name === product.name
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}

// ======================================
// CHANGE QUANTITY
// ======================================

function changeQuantity(name, amount) {

    const item = cart.find(
        product => product.name === name
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(
            product => product.name !== name
        );

    }

    updateCart();

}

// ======================================
// UPDATE CART
// ======================================

function updateCart() {

    const container = document.getElementById("cart-items");

    if (cart.length === 0) {

        container.innerHTML = `
            <p style="text-align:center; padding:20px;">
                Votre panier est vide.
            </p>
        `;

    } else {

        container.innerHTML = cart.map(item => `

            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>${item.price} DH / unité</p>
                </div>

                <div class="quantity">

                    <button
                        onclick="changeQuantity('${item.name}', -1)">
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button
                        onclick="changeQuantity('${item.name}', 1)">
                        +
                    </button>

                </div>

                <strong>
                    ${item.price * item.quantity} DH
                </strong>

            </div>

        `).join("");

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("total").textContent =
        total + " DH";

    document.getElementById("cart-count").textContent =
        count;

}

// ======================================
// CHECKOUT - WHATSAPP
// ======================================

function checkout() {

    if (cart.length === 0) {

        alert("Votre panier est vide !");
        return;

    }

    const name = prompt("Votre nom :");

    if (!name || !name.trim()) return;

    const phone = prompt("Votre numéro de téléphone :");

    if (!phone || !phone.trim()) return;

    const address = prompt("Votre adresse de livraison :");

    if (!address || !address.trim()) return;

    let message = "Bonjour LA BRISA FOOD !\n\n";

    message += "Nom : " + name + "\n";
    message += "Téléphone : " + phone + "\n";
    message += "Adresse : " + address + "\n\n";

    message += "MA COMMANDE :\n";

    cart.forEach(item => {

        message +=
            item.name + " x " +
            item.quantity + " = " +
            (item.price * item.quantity) + " DH\n";

    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += "\nTOTAL : " + total + " DH";

    const whatsappNumber = "212690116391";

    const url =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);
        supabaseClient
        .from("orders")
        .insert({
            customer_name: name,
            phone: phone,
            address: address,
            items: cart.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
            total: total
        })
        .then(({ error }) => {
            if (error) console.error("Erreur commande:", error);
        });

    window.open(url, "_blank");

}

// ======================================
// START WEBSITE
// ======================================

showCategories();
displayProducts(menu);
updateCart();


const SUPABASE_URL = "https://dzpdbjpmqtdzflpmincd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_I5fjwhf0JCGqdmNkuzWMpw_tNh_a0rI";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function loadMenuFromSupabase() {
    const { data, error } = await supabaseClient
        .from("menu")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        console.error("Supabase error:", error);
        return;
    }

    if (data && data.length > 0) {
        menu.splice(0, menu.length, ...data);
        displayProducts(menu);
    }
}

loadMenuFromSupabase();
