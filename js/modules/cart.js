let cart = [];

/**
* Calcula el total del pedido.
* @returns {number} Total del pedido.
*/
const calculateTotal = () => {
    return cart.reduce((sum, current) => sum + (current.price * current.quantity), 0);
}

/**
* Generar el HTML de un item agregado al carrito
* @param {Object} cartItem - Elemento de item
* @return {string} Texto HTML para el ítem agregado
*/
const createCartItemHTML = cartItem => {
    return `<div class="cart-item>
        <span>${cartItem.name} (x${cartItem.quantity})</span>
        <div class="quantity-control">
            <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, -1)">-</button>
            <span class="quantity-display">${cartItem.quantity}</span>
            <button class="quantity-btn" onclick="updateItemQuantity(${cartItem.id}, 1)">+</button>
        </div>
        <span>$${(cartItem.price * cartItem.quantity).toFixed(2)}</span>
    </div>`;
}

/**
* Actualiza carrito de compras
*/
const updateCartDisplay = () => {
    const total = document.getElementById("total-amount");

    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = '';

    if(cart.length === 0){
        cartItems.innerHTML = `<p>Tu carrito está vacío.</p>`;
    }
    else{
        cart.forEach(c => {
            const detailsHTML = createCartItemHTML(c);
            cartItems.innerHTML += detailsHTML;
        })

        total.textContent = calculateTotal().toFixed(2);
    }
}

/**
* Funcionalidad de botón "Agregar a carrito".
* @param {number} itemId - ID del item seleccionado
*/
const addToCart = itemId => {
    try {
        const numberId = parseInt(itemId);
        const menuAdded = MENU.find(i => i.id === numberId);

        if(!menuAdded){
            throw new OrderError("Perdón, este menú no se pudo encontrar");
        }

        const cartItem = cart.find(item => item.id === numberId);

        if (cartItem) {
            cartItem.quantity += 1;
        } else {
            cart.push({ ...menuAdded, quantity: 1 });
        }

        updateCartDisplay();

        console.log('Carrito actualizado: ', cart);
    } catch (error) {
        handleError(error);
    }
}

/**
* Actualizar la cantidad de un item del carrito
* @param {number} itemId - ID del item seleccionado
* @param {number} change - Aumento o disminución del item
*/
const updateItemQuantity = (itemId, change) => {
    try {
        const numberId = parseInt(itemId);
        const cartItemIndex = cart.findIndex(i => i.id === numberId);

        if(cartItemIndex === -1){
            throw new OrderError("Perdón, este pedido no se pudo encontrar. No es posible actualizar la cantidad");
        }

        cart[cartItemIndex].quantity += change;
        if(cart[cartItemIndex].quantity < 1){
            cart.splice(cartItemIndex, 1); // Remove item if quantity is 0 or less
        }

        updateCartDisplay();
    }
    catch(error) {
        handleError(error);
    }
}