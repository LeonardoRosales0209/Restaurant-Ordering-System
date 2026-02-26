class OrderError extends Error{
    constructor(message){
        super(message);
        this.name = "OrderError";
    }
}

/**
* Maneja el error.
* @param {Error} error - Error
*/
const handleError = error => {
    const container = document.getElementById("error-container");
    const div = document.createElement('div');
    div.classList.add('error-message');
    div.textContent = error.message;

    container.appendChild(div);
    setTimeout(() => {
        div.remove();
    }, 3000);
}