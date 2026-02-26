// Your DOMContentLoaded event listener and setup logic will go here

/**
* Generar los botones de categoría
*/
const setupCategoryButtons = () => {
    const categoryContainer = document.getElementById('category-buttons');

    // Add "All" button
    let allButton = document.createElement('button');
    allButton.className = 'category-btn active'; // Active by default
    allButton.textContent = 'Todas';
    allButton.dataset.category = 'all';
    allButton.onclick = () => filterByCategory('all');
    categoryContainer.appendChild(allButton);

    // Add buttons for each category (categories is globally available from menu-data.js)
    UNIQUE_CATEGORIE.forEach(c => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = c;
        button.dataset.category = c;
        button.onclick = () => filterByCategory(c);
        categoryContainer.appendChild(button);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Display initial menu (all items) and set "All" button active
    setupCategoryButtons();

    filterByCategory('all');

    updateCartDisplay();
});