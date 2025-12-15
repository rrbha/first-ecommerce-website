
window.onload = function() {
    updateCartBadge(); // تهيئة عداد السلة
    loadProductData(); // تحميل البيانات الافتراضية
};

function updateCartBadge() {
    var cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        cartBadge.textContent = '0';
    }
}

function loadProductData() {
    var productName = document.getElementById('productName');
    var productPrice = document.getElementById('productPrice');
    var productCategory = document.getElementById('productCategory');
    var productOccasion = document.getElementById('productOccasion');
    var productDescription = document.getElementById('productDescription');
    var breadcrumbProduct = document.getElementById('breadcrumbProduct');
    var productBadge = document.getElementById('productBadge');
    var mainImage = document.getElementById('productImage');

    if (productName) productName.textContent = 'Romance Bouquet';
    if (productPrice) productPrice.textContent = '$89.99';
    if (productCategory) productCategory.textContent = 'Bouquet';
    if (productOccasion) productOccasion.textContent = 'Anniversary';
    if (productDescription) {
        productDescription.textContent = 'A stunning arrangement of premium red roses and white lilies, perfectly designed to express your deepest emotions. This elegant bouquet features fresh flowers carefully selected and arranged by our expert florists.';
    }
    if (breadcrumbProduct) breadcrumbProduct.textContent = 'Romance Bouquet';
    if (productBadge) productBadge.textContent = 'Anniversary';
    
    
    var defaultImageSrc = 'https://i.pinimg.com/736x/cc/c9/e7/ccc9e735042da536976a0376836bc8c6.jpg';
    var galleryImage1 = document.getElementById('galleryImage1'); 
    if (mainImage) mainImage.src = defaultImageSrc;

    if (galleryImage1) galleryImage1.src = defaultImageSrc;
    // ... بعدين ...
}

function changeImage(index) {
    var mainImage = document.getElementById('productImage');
    var galleryContainer = document.getElementById('galleryContainer');
    
    if (!galleryContainer) return;

    var galleryItems = galleryContainer.children;
    
    for (var i = 0; i < galleryItems.length; i++) {
        var item = galleryItems[i];
        if (item.nodeType == 1 && item.className.indexOf('active') > -1) { 
             item.className = 'gallery-item'; 
        }
    }
    
    if (galleryItems[index]) {
        var selectedItem = galleryItems[index];
        selectedItem.className = 'gallery-item active'; 
        
        var newImage = selectedItem.children[0]; 
        
        if (newImage && mainImage) {
            mainImage.src = newImage.src;
        }
    }
}
window.changeImage = changeImage;
function increaseQuantity() {
    var quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        var currentValue = parseInt(quantityInput.value); 
        var maxValue = parseInt(quantityInput.getAttribute('max'));
        
        if (currentValue < maxValue) { 
            quantityInput.value = currentValue + 1; 
        }
    }
}

// تقليل الكمية
function decreaseQuantity() {
    var quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        var currentValue = parseInt(quantityInput.value); 
        var minValue = parseInt(quantityInput.getAttribute('min'));
        
        if (currentValue > minValue) { 
            quantityInput.value = currentValue - 1; 
        }
    }
}

function addToCart(productId) {
    var badge = document.getElementById('cartBadge');
    var currentCount = parseInt(badge.textContent);
    
    if (isNaN(currentCount)) {
        currentCount = 0;
    }
    
    badge.textContent = currentCount + 1;
    
    window.alert('Product added to cart!');
}

function addToCartDetail() {
    var productName = document.getElementById('productName');
    var quantity = document.getElementById('quantity');
    var cartBadge = document.getElementById('cartBadge');
    
    if (productName && quantity && cartBadge) {
        var currentBadge = parseInt(cartBadge.textContent);
        var addedQuantity = parseInt(quantity.value);
        
        if (isNaN(currentBadge)) currentBadge = 0;
        if (isNaN(addedQuantity)) addedQuantity = 0;
        
        cartBadge.textContent = currentBadge + addedQuantity;
        
        window.alert('Added ' + addedQuantity + ' x ' + productName.textContent + ' to cart');
        
        quantity.value = '1';
    }
}

window.changeImage = changeImage;
window.increaseQuantity = increaseQuantity;
window.decreaseQuantity = decreaseQuantity;
window.addToCart = addToCart;
window.addToCartDetail = addToCartDetail;