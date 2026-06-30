const allProducts = [
    {
        id: 1,
        name: "Remera de Jhonny Bravo",
        description: "Polera de poliester sublimada con una illustracion de Jhonny Bravo, ligera, comoda y facil de combinar",
        price: 51.34,
        image: "assets/images/5e52cfcdd24b1c3927e6665f54b930ba.jpg" 
    },
    {
        id: 2,
        name: "Trio de termos Escandalosos",
        description: "Juego de tres termos cada uno con la imagen de los de los osos de la serie animada de Escandalosos",
        price: 100.50,
        image: "assets/images/9ee6e4c4a9722745a7e01bd968d26b4e.jpg"
    },
    {
        id: 3,
        name: "Taza Sublimada de Rick",
        description: "Taza simple sublimada con una imagen de Rick haciendo referencia a la iconica imagen de Albert Einstein",
        price: 24.99,
        image: "assets/images/15a1577d0e12e710af99c556a11becb0.jpg"
    },
    {
        id: 4,
        name: "Polera estampada de Evangelion",
        description: "Polera de algodon color crema con un estampado de un solo color del anime evangelion",
        price: 48.99,
        image: "assets/images/21cd44500fb9df2088076af6882df7fd.jpg"
    },
  {
        id: 5,
        name: "Taza Sublidad de Better Call Saul",
        description: "Taza sublimada de ceramica con una imagen de la serie Better call Saul",
        price: 27.50,
        image: "assets/images/635f981e7a42b0c4dd7351400c61af12.jpg"
    },  
      {
        id: 6,
        name: "Almohada de Goku",
        description: "Almohada sublimada en tela impala con una imagen de Goku de anime Dragon Ball Z ",
        price: 45.50,
        image: "assets/images/64dc5d5abb220fc1ba5c16cbe44d4d88.jpg"
    },
    {
        id: 7,
        name: "Taza Magica Dragon Ball Super",
        description: "Taza Magica que muestra su imagen solo con temperaturas altas",
        price: 26.50,
        image: "assets/images/5924dc7d669f75665411f2aac553996f.jpg"
    },
    {
        id: 8,
        name: "Almohada de Snoopy",
        description: "Almohada de Snoopy sublimada en tela impala con fondo amarillo",
        price: 35.50,
        image: "assets/images/b8efec31cd3942a20c34c24c2dcd7aac.jpg"
    },
    {
        id: 9,
        name: "Almohadas Pokemon",
        description: "Cuatro almohadas miniatura de pokemones de la primera generacion",
        price: 69.99,
        image: "assets/images/c40bf64fb7a5a5b042f3c4001df7cda8.jpg"
    },
    {
        id: 10,
        name: "Remera Estampada",
        description: "Remera de algodon color crema estampada con una imagen de un solo color",
        price: 41.56,
        image: "assets/images/d02c6b7e5a1a6991f9986608bea06d5c.jpg"
    },
    {
        id: 11,
        name: "Termo de Saturo Gojo",
        description: "Termo de aluminio sublimado con una imagen de Satura Gojo",
        price: 24.99,
        image: "assets/images/d2cb950f3c193033743c4ac23e472ebc.jpg"
    },
        {
        id: 12,
        name: "Taza Sublimada",
        description: "Taza simple sublimada con una imagen de los pollos hermanos",
        price: 21.50,
        image: "assets/images/f592fa6ac3f35b97d0f5e7bdbdc50b5d.jpg"
    },
    
];


let cart = [];
let currentPage = 1;
const itemsPerPage = 4; 
let filteredProducts = [...allProducts];


const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('searchInput');
const cartItemsContainer = document.getElementById('cart-items');
const totalAmountSpan = document.getElementById('total-amount');
const cartCountSpan = document.getElementById('cart-count');



function displayProducts() {
    productGrid.innerHTML = "";
    

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = filteredProducts.slice(start, end);

    if (paginatedItems.length === 0) {
        productGrid.innerHTML = "<p>No se encontraron productos.</p>";
    }

    paginatedItems.forEach(prod => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${prod.image}" alt="${prod.name}">
                <h3>${prod.name}</h3>
                <p class="description">${prod.description}</p>
                <p class="price">$${prod.price.toFixed(2)}</p>
                <button class="btn-add" onclick="addToCart(${prod.id})">Agregar al carrito</button>
            </div>
        `;
    });
    updatePaginationControls();
}


function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    const inCart = cart.find(item => item.id === id);

    if (inCart) {
        inCart.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    renderCart();
}

function updateQuantity(id, change) {
    const item = cart.find(p => p.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            renderCart();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    renderCart();
}

function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        count += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <div class="cart-info">
                    <strong>${item.name}</strong>
                    <span>Precio: $${item.price.toFixed(2)}</span>
                    <span>Cantidad: ${item.quantity}</span>
                </div>
                <div class="cart-controls">
                    <button class="btn-plus" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="btn-minus" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <button class="btn-danger" onclick="removeFromCart(${item.id})">Eliminar</button>
                </div>
            </div>
        `;
    });

    totalAmountSpan.innerText = total.toFixed(2);
    cartCountSpan.innerText = count;
}


searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    filteredProducts = allProducts.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.description.toLowerCase().includes(term)
    );
    currentPage = 1
    displayProducts();
});


function updatePaginationControls() {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    document.getElementById('pageInfo').innerText = `Página ${currentPage} de ${totalPages || 1}`;
    
    document.getElementById('prevPage').disabled = (currentPage === 1);
    document.getElementById('nextPage').disabled = (currentPage === totalPages || totalPages === 0);
}

document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayProducts();
        window.scrollTo(0, 0); 
    }
});

document.getElementById('nextPage').addEventListener('click', () => {
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayProducts();
        window.scrollTo(0, 0);
    }
});

document.getElementById('clear-cart').addEventListener('click', () => {
    if(confirm("¿Estás seguro de vaciar el carrito?")) {
        cart = [];
        renderCart();
    }
});

displayProducts();