<?php
session_start();

$index = $_POST["index"];

if (isset($_SESSION["cart"][$index])) {
    unset($_SESSION["cart"][$index]);
    // شرحت هاي الخطوة في ملف تحديث السلة بسبب مشكلة واجهتني, ممكن تستغني عنها لانه فش لوب
    $_SESSION["cart"] = array_values($_SESSION["cart"]);
}

header("location: cart.php");

?>