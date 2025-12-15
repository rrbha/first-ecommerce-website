// ==================== Products Data ====================
var PRODUCTS = [
    { id: 'product1', name: 'classic rose elegance', price: 45.99 },
    { id: 'product2', name: 'spring garden mix', price: 38.99 },
    { id: 'product3', name: 'luxury peonies', price: 65.99 },
    { id: 'product4', name: 'blossom harmony', price: 49.99 },
    { id: 'product5', name: 'white serenity', price: 42.50 },
    { id: 'product6', name: 'sunny bouquet', price: 34.99 },
    { id: 'product7', name: 'valentine romance', price: 59.99 },
    { id: 'product8', name: 'lavender dreams', price: 41.99 },
    { id: 'product9', name: 'tropical paradise', price: 55.99 },
    { id: 'product10', name: 'baby bliss', price: 47.99 },
    { id: 'product11', name: 'graduation glory', price: 52.99 },
    { id: 'product12', name: 'get well wishes', price: 39.99 },
    { id: 'product13', name: 'elegant orchids', price: 72.99 },
    { id: 'product14', name: 'rustic charm', price: 68.99 },
    { id: 'product15', name: 'pink perfection', price: 43.99 },
    { id: 'product16', name: 'peaceful memorial', price: 56.99 },
    { id: 'product17', name: 'autumn harvest', price: 44.99 },
    { id: 'product18', name: 'garden delight', price: 37.99 }
];

// ==================== Filter Variables ====================
var searchText = "";
var selectedSort = "default";
var minPrice = 0;
var maxPrice = 1000;

// ==================== Page Load ====================
window.onload = function() {
    setupEvents();
    applyAllFilters();
};

// ==================== Setup Events ====================
function setupEvents() {
    // Search Event
    var searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.oninput = function() {
            searchText = this.value.toLowerCase();
            applyAllFilters();
        };
    }

    // Occasion Checkboxes Events
    if (document.getElementById("occasionValentine")) {
        document.getElementById("occasionValentine").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionAnniversary")) {
        document.getElementById("occasionAnniversary").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionBirthday")) {
        document.getElementById("occasionBirthday").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionWedding")) {
        document.getElementById("occasionWedding").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionGraduation")) {
        document.getElementById("occasionGraduation").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionGetWell")) {
        document.getElementById("occasionGetWell").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionThankYou")) {
        document.getElementById("occasionThankYou").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionNewBaby")) {
        document.getElementById("occasionNewBaby").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionSympathy")) {
        document.getElementById("occasionSympathy").onchange = applyAllFilters;
    }
    if (document.getElementById("occasionJustBecause")) {
        document.getElementById("occasionJustBecause").onchange = applyAllFilters;
    }

    // Apply Price Button Event
    var applyPriceButton = document.getElementById("applyPrice");
    if (applyPriceButton) {
        applyPriceButton.onclick = function() {
            var minInput = document.getElementById("minPrice").value;
            var maxInput = document.getElementById("maxPrice").value;
            
            minPrice = minInput == "" ? 0 : parseFloat(minInput);
            maxPrice = maxInput == "" ? 1000 : parseFloat(maxInput);
            
            applyAllFilters();
        };
    }

    // Sort Select Event
    var sortSelectElement = document.getElementById("sortSelect");
    if (sortSelectElement) {
        sortSelectElement.onchange = function() {
            selectedSort = this.value;
            applyAllFilters(); 
        };
    }

    // Reset Button Event
    var resetButton = document.getElementById("resetFilters");
    if (resetButton) {
        resetButton.onclick = resetAll;
    }
}

// ==================== Apply All Filters ====================
function applyAllFilters() {
    // Get Checkbox States
    var valentine = document.getElementById("occasionValentine") && document.getElementById("occasionValentine").checked;
    var anniversary = document.getElementById("occasionAnniversary") && document.getElementById("occasionAnniversary").checked;
    var birthday = document.getElementById("occasionBirthday") && document.getElementById("occasionBirthday").checked;
    var wedding = document.getElementById("occasionWedding") && document.getElementById("occasionWedding").checked;
    var graduation = document.getElementById("occasionGraduation") && document.getElementById("occasionGraduation").checked;
    var getWell = document.getElementById("occasionGetWell") && document.getElementById("occasionGetWell").checked;
    var thankYou = document.getElementById("occasionThankYou") && document.getElementById("occasionThankYou").checked;
    var newBaby = document.getElementById("occasionNewBaby") && document.getElementById("occasionNewBaby").checked;
    var sympathy = document.getElementById("occasionSympathy") && document.getElementById("occasionSympathy").checked;
    var justBecause = document.getElementById("occasionJustBecause") && document.getElementById("occasionJustBecause").checked;
    
    var noneSelected = !valentine && !anniversary && !birthday && !wedding && !graduation && !getWell && !thankYou && !newBaby && !sympathy && !justBecause;

    // Array to store matching products
    var matchingProducts = [];

    // Loop through products and apply filters
    for (var i = 0; i < PRODUCTS.length; i++) {
        var product = PRODUCTS[i];
        
        // 1. Search Filter
        var searchMatch = searchText == "" || product.name.toLowerCase().indexOf(searchText) !== -1;

        // 2. Price Filter
        var priceMatch = product.price >= minPrice && product.price <= maxPrice;

        // 3. Occasion Filter
        var occasionMatch = noneSelected ||
                            (product.id == 'product1' && anniversary) || 
                            (product.id == 'product2' && birthday) ||    
                            (product.id == 'product3' && wedding) ||     
                            (product.id == 'product4' && birthday) ||    
                            (product.id == 'product5' && sympathy) ||    
                            (product.id == 'product6' && birthday) ||    
                            (product.id == 'product7' && valentine) ||   
                            (product.id == 'product8' && thankYou) ||    
                            (product.id == 'product9' && justBecause) || 
                            (product.id == 'product10' && newBaby) ||    
                            (product.id == 'product11' && graduation) || 
                            (product.id == 'product12' && getWell) ||    
                            (product.id == 'product13' && anniversary) ||
                            (product.id == 'product14' && wedding) ||    
                            (product.id == 'product15' && birthday) ||   
                            (product.id == 'product16' && sympathy) ||    
                            (product.id == 'product17' && thankYou) ||    
                            (product.id == 'product18' && justBecause);   
        
        // Show or Hide Product
        var productElement = document.getElementById(product.id);
        if (searchMatch && priceMatch && occasionMatch) {
            matchingProducts.push(product);
            if (productElement) {
                productElement.style.display = "block";
            }
        } else {
            if (productElement) {
                productElement.style.display = "none";
            }
        }
    }

    // After filtering, sort and display results
    sortAndDisplayResults(matchingProducts);
}

// ==================== Sort and Display Results ====================
function sortAndDisplayResults(matchingProducts) {
    var sortedProducts = matchingProducts;

    // Sort based on selected option
    if (selectedSort === "price-low") {
        sortedProducts.sort(function(a, b) { return a.price - b.price; });
    } else if (selectedSort === "price-high") {
        sortedProducts.sort(function(a, b) { return b.price - a.price; });
    } else if (selectedSort === "name-az") {
        sortedProducts.sort(function(a, b) {
            if (a.name < b.name) return -1;
            if (a.name > b.name) return 1;
            return 0;
        });
    } else if (selectedSort === "default") {
        // Default sort: by product ID number
        sortedProducts.sort(function(a, b) {
            var numA = parseInt(a.id.substring(7));
            var numB = parseInt(b.id.substring(7));
            return numA - numB;
        });
    }

    // Reorder elements visually in DOM
    var container = document.getElementById("productsGrid");
    
    if (container) {
        for (var i = 0; i < sortedProducts.length; i++) {
            var productId = sortedProducts[i].id;
            var productElement = document.getElementById(productId);
            
            if (productElement) {
                container.appendChild(productElement);
            }
        }
    }
    
    // Update results count
    updateResultsCount();
}

// ==================== Reset All Filters ====================
function resetAll() {
    // Reset input fields
    var searchInput = document.getElementById("searchInput");
    if (searchInput) searchInput.value = "";
    
    var minPriceInput = document.getElementById("minPrice");
    if (minPriceInput) minPriceInput.value = "";
    
    var maxPriceInput = document.getElementById("maxPrice");
    if (maxPriceInput) maxPriceInput.value = "";
    
    var sortSelectElement = document.getElementById("sortSelect");
    if (sortSelectElement) sortSelectElement.value = "default";

    // Uncheck all checkboxes
    var ids = ["occasionValentine", "occasionAnniversary", "occasionBirthday", "occasionWedding", 
               "occasionGraduation", "occasionGetWell", "occasionThankYou", "occasionNewBaby", 
               "occasionSympathy", "occasionJustBecause"];
    
    for (var i = 0; i < ids.length; i++) {
        var checkbox = document.getElementById(ids[i]);
        if (checkbox) checkbox.checked = false;
    }

    // Reset variables
    searchText = "";
    selectedSort = "default";
    minPrice = 0;
    maxPrice = 1000;

    // Apply filters (will show all products)
    applyAllFilters();
}

// ==================== Update Results Count ====================
function updateResultsCount() {
    var count = 0;
    
    for (var i = 1; i <= 18; i++) {
        var productId = "product" + i;
        var element = document.getElementById(productId);
        
        if (element && element.style.display !== "none") {
            count = count + 1;
        }
    }
    
    var resultsCountElement = document.getElementById("resultsCount");
    if (resultsCountElement) {
        resultsCountElement.innerHTML = "Showing <strong>" + count + "</strong> products";
    }
}

// ==================== Add to Cart ====================
/*function addToCart(id) {
    alert("Product added to cart!");
    
    // Update cart badge
    var badge = document.getElementById("cartBadge");
    if (badge) {
        var currentCount = parseInt(badge.innerHTML);
        if (isNaN(currentCount)) {
            currentCount = 0;
        }
        badge.innerHTML = currentCount + 1;
        badge.style.display = "inline-block";
    }
}*/