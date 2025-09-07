// CART DROPDOWN
// show dropdown when click on cart icon 

document.querySelector('.cart-icon').addEventListener('click', function(){
    document.querySelector('.cart-dropdown').classList.toggle('active')
    });

// close dropdown
document.querySelector('.close').addEventListener('click', function() {
    document.querySelector('.cart-dropdown').classList.remove('active')
});


// render products
import { products } from '../data/products';

document.addEventListener("DOMContentLoaded", function() {
let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const checkoutCountElement = document.querySelector(".cart-icon_count");
    const cartDropdownElement = document.querySelector(".cart-dropdown");
    const cartItemsElement = document.querySelector(".cart-dropdown_items");
    const cartTotalElement = document.querySelector(".cart-dropdown_total-price");
    const productListElement = document.querySelector(".products");
    const toastContainer = document.querySelector(".toast-container");

    // function to render products
    function renderProducts(products) {
        productListElement.innerHTML =  ''; // clear existing content

        products.forEach(product => {
            const productElement = document.createElement('div');
            productElement.classList.add('product');
            productElement.setAttribute('data-id', product.id);

            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <h2 class="product-name">${product.name}</h2>
                <p class="product-price"> $${product.price.toFixed(2)}</p>
                <p class="product-description">${product.description}</p>
                <button  class="add-to-cart"> Add to Basket </button>
                `;

                productListElement.appendChild(productElement);
                console.log('Successful!')
            
        });

        attachAddToCartListeners();
    }
    
    // add items to cart
    function attachAddToCartListeners() {
        document.querySelectorAll(".add-to-cart").forEach(button => {
            button.addEventListener("click",  function() {
                const productElement = this.parentElement;
                const productId = Number(productElement.getAttribute("data-id"));
                const productName = productElement.querySelector(".product-name").textContent;
                // Clean price string to remove all non-numeric except dot
                const priceText = productElement.querySelector(".product-price").textContent;
                const productPrice = parseFloat(priceText.replace(/[^0-9.]/g, ''));
                const productImage = productElement.querySelector(".product-image").src;

                const existingProduct = cart.find(item => item.id === productId);

                if(existingProduct) {
                    existingProduct.quantity++;
                } else {
                    const product = {
                        id: productId,
                        name: productName,
                        price: productPrice, 
                        image: productImage,
                        quantity: 1
                    };
                    cart.push(product);
                }
                updateCart();
                showToast(`${productName} added to basket`, 'success');
            });
        });
    }

    // update cart and checkout count
    function updateCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
        checkoutCountElement.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
        updateDropdown();
    }

    function updateDropdown() {
        cartItemsElement.innerHTML = ' ';
        let total = 0;

        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.classList.add('cart-dropdown_item');
            li.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-dropdown_item-image">
            <span class="cart-dropdown_item-name">${item.name}</span>
            <span class="cart-dropdown_item-quantity">x${item.quantity}</span>
            <span class="cart-dropdown_item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            <div class="cart-dropdown_upper-buttons">
                <button class="increase"> + </button>
                <button class="decrease"> - </button>
                <button class="remove"> x </button>
            </div>
            `;

            // increase
            li.querySelector ('.increase').addEventListener('click', () => {
                item.quantity++;
                updateCart();
            });

            // decrease
            li.querySelector('.decrease').addEventListener('click', () => {
                if(item.quantity > 1) {
                    item.quantity--;
                    updateCart();
                } else {
                    cart.splice(index, 1); //remove item
                    updateCart();
                }
            });

            // remove 
            li.querySelector('.remove').addEventListener('click', () => {
                cart.splice(index, 1);
                showToast(`${item.name} removed from basket`, 'error');
                updateCart();
            });

            cartItemsElement.appendChild(li);
            total += item.price * item.quantity;
        });

        cartTotalElement.textContent = total.toFixed(2);
    }

    // clear basket
    function clearCart() {
        cart = [];
        updateCart();
        showToast('Cleared entire basket', 'error');
    }

    // toast notifications
    function showToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type} toast-visible`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        // remove after a few seconds
        setTimeout(() => {
            toast.classList.remove('toast-visible');
            toast.addEventListener('transitioned', () => toast.remove());
        }, 3000);
    }
    renderProducts(products);
    updateCart();

    // clear entire basket 
    document.querySelector('.clear-basket').addEventListener('click', clearCart);


});
