// Your functions for displaying menu items and filtering will go here

// Placeholder for addToCart - will be implemented in a later lab
// You can define this now to avoid 'not defined' errors from onclick attributes
// function addToCart(itemId) {
//     console.log(`Item ${itemId} add to cart clicked (functionality to be implemented).`);
// }

/**
* Generar el HTML de un elemento del menú
* @param {Object} menuItem - Elemento de item
* @return {string} Texto HTML para el ítem del menú
*/
const createMenuItemHTML = menuItem => {
    return `<div class="menu-item>
        <div class="menu-item-details">
            <span>${menuItem.name} - $${menuItem.price.toFixed(2)}</span>
            <span class="menu-item-category">${menuItem.category}</span>
        </div>
        <button onclick="addToCart(${menuItem.id})">Agregar Pedido</button>
    </div>`;
}

/**
* Muestra los menús disponibles.
* @param {Array} menuItemsToDisplay - Arreglo de los menú con filtro aplicado.
*/
const displayMenuItems = (menuItemsToDisplay) => {
    const menuItems = document.getElementById("menu-items");
    menuItems.innerHTML = '';

    menuItemsToDisplay.forEach(m => {
        const detailsHTML = createMenuItemHTML(m);
        menuItems.innerHTML += detailsHTML;
    });
} 

/**
* Filtra por categoría.
* @param {string} category - Filtro seleccionado
*/
const filterByCategory = (category) => {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove('active'));
    document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');

    let filteredMenu;
    if(category === 'all'){
        filteredMenu = MENU;
    }
    else{
        filteredMenu = MENU.filter(m => m.category === category);
    }
    displayMenuItems(filteredMenu);
}