var selectedItems = []; 
var currentItemName = ""; 
var currentItemPrice = 0;

function initializePage() {
  var statusElement = document.getElementById("statusMessage");
  if (statusElement) {
    statusElement.innerHTML = "Page Initialized. Ready to add items.";
  }
  updateSelectedItemsList();
}

window.onload = initializePage;

function validateItemName() {
  var input = document.getElementById("itemNameInput");
  var validationMsg = document.getElementById("validationFeedback");
  currentItemName = input.value;

  if (currentItemName == "") {
    validationMsg.innerHTML = "Item name cannot be empty!";
    validationMsg.style.display = "block";
  } else {
    validationMsg.innerHTML = "";
    validationMsg.style.display = "none";
  }
}

function addItem() {
  var name = document.getElementById("itemNameInput").value;
  var quantity = parseInt(document.getElementById("itemQuantityInput").value);
  var price = 5.0;

  if (name == "" || quantity < 1) {
    window.alert("Please enter a valid name and quantity (>= 1)!");
    return;
  }

  var newItem = {
    name: name,
    quantity: quantity,
    price: price,
  };

  selectedItems.push(newItem);
  window.alert("Added " + quantity + " x " + name + "!");

  updateSelectedItemsList();
  updateOrderSummary();
}

function updateSelectedItemsList() {
  var list = document.getElementById("selectedItemsList");
  var totalItems = 0;
  var listHTML = "";

  for (var i = 0; i < selectedItems.length; i++) {
    var item = selectedItems[i];
    var subtotal = item.price * item.quantity;

    totalItems += item.quantity;

    listHTML +=
      "<p>" +
      item.name +
      " (" +
      item.quantity +
      " units) - Total: $" +
      subtotal +
      "</p>";
  } 

  list.innerHTML = listHTML;

  if (document.getElementById("cartBadge")) {
    document.getElementById("cartBadge").innerHTML = totalItems;
  }
}

function updateOrderSummary() {
  var totalAmount = 0;

  for (var i = 0; i < selectedItems.length; i++) {
    var item = selectedItems[i];
    totalAmount += item.price * item.quantity;
  }

  var summaryElement = document.getElementById("orderTotal");

  if (summaryElement) {
    summaryElement.innerHTML = "Total Amount: $" + totalAmount;
  }
}

function toggleListVisibility() {
  var list = document.getElementById("selectedItemsList");
  if (list.style.display === "none") {
    list.style.display = "block";
  } else {
    list.style.display = "none";
  }
}

function preventInvalidChar(event) {
  var keyCode = event.which ? event.which : event.keyCode;
  if (keyCode >= 65 && keyCode <= 90) {
    event.preventDefault();
    window.alert("Only numbers are allowed in this field!");
  }
}

window.addItem = addItem;
window.toggleListVisibility = toggleListVisibility;
window.validateItemName = validateItemName;

window.preventInvalidChar = preventInvalidChar
