const MENU = [
    { id: 1, name: 'Burger', price: 8.99, category: 'Mains' },
    { id: 2, name: 'Pizza', price: 10.99, category: 'Mains' },
    { id: 3, name: 'Salad', price: 6.99, category: 'Sides' },
    { id: 4, name: 'Fries', price: 3.99, category: 'Sides' },
    { id: 5, name: 'Soda', price: 1.99, category: 'Drinks' }
];

// Your code to define 'categories' will go here
// const productList = [{type: 'Electronics'}, {type: 'Books'}, {type: 'Electronics'}];
// const uniqueProductTypes = [...new Set(productList.map(product => product.type))];
// console.log(uniqueProductTypes); // Output: ['Electronics', 'Books']

const CATEGORIES = MENU.map(m => m.category);
const UNIQUE_CATEGORIE = [... new Set(CATEGORIES.map(c => c))] //Se usa [... ] para volverlo Array, si no se queda como Set

