let cart = [];

const calculateTotal = () => {
    return cart.reduce((sum, current) => sum + (current.price * current.quantity), 0);
}

const updateCartDisplay = () => {
    const total = document.getElementById("total-amount");

    const cart_items = document.getElementById("cart-items");
    cart_items.innerHTML = '';

    if(cart.length === 0){
        cart_items.innerHTML = `<p>Tu carrito está vacío.</p>`;
    }
    else{
        cart.forEach(c => {
            const detailsHTML = `<div class="cart-item>
                <span>${c.name} (x${c.quantity})</span>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateItemQuantity(${c.id}, -1)">-</button>
                    <span class="quantity-display">${c.quantity}</span>
                    <button class="quantity-btn" onclick="updateItemQuantity(${c.id}, 1)">+</button>
                </div>
                <span>$${(c.price * c.quantity).toFixed(2)}</span>
            </div>`;
            cart_items.innerHTML += detailsHTML;
        })

        total.textContent = calculateTotal().toFixed(2);
    }
}

const addToCart = itemId => {
    try {
        const numberId = parseInt(itemId);
        const menuAdded = menu.find(i => i.id === numberId);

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