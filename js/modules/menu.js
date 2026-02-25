// Your functions for displaying menu items and filtering will go here

// Placeholder for addToCart - will be implemented in a later lab
// You can define this now to avoid 'not defined' errors from onclick attributes
// function addToCart(itemId) {
//     console.log(`Item ${itemId} add to cart clicked (functionality to be implemented).`);
// }

const displayMenuItems = (menuItemsToDisplay) => {
    const menu_items = document.getElementById("menu-items");
    menu_items.innerHTML = '';

    menuItemsToDisplay.forEach(m => {
        const detailsHTML = `<div class="menu-item>
            <div class="menu-item-details">
                <span>${m.name} - $${m.price.toFixed(2)}</span>
                <span class="menu-item-category">${m.category}</span>
            </div>
            <button onclick="addToCart(${m.id})">Agregar Pedido</button>
        </div>`;

        menu_items.innerHTML += detailsHTML;
    });
} 

const filterByCategory = (category) => {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove('active'));
    document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');

    let filteredMenu;
    if(category === 'all'){
        filteredMenu = menu;
    }
    else{
        filteredMenu = menu.filter(m => m.category === category);
    }
    displayMenuItems(filteredMenu);
}