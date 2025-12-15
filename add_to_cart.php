<?php
session_start();
require "config.php";

// استقبال البيانات
$arrangement_id = isset($_POST["id"]) ? $_POST["id"] : 0;

// عشان يجيب تفاصيل الباقة من الداتابيز
$query = "SELECT * FROM arrangements WHERE arrangement_id = $arrangement_id";
$result = $conn->query($query);

if ($result->num_rows > 0) {
    $arrangement = $result->fetch_assoc();
    
    // انشاء السلة بالسيشن اذا مش موجودة
    if (!isset($_SESSION["cart"])) {
        $_SESSION["cart"] = [];
    }
    
    //نتحقق اذا الباقة موجودة بالسلة
    $found = false;
    foreach ($_SESSION["cart"] as &$item) {
        if ($item['arrangement_id'] == $arrangement_id) {
            $item['quantity'] += 1;
            $found = true;
            break;
        }
    }
    
    // بضيف الباقة اذا مش موجودة
    if (!$found) {
        $_SESSION["cart"][] = [
            'arrangement_id' => $arrangement['arrangement_id'],
            'name' => $arrangement['arrangement_name'],
            'price' => $arrangement['base_price'],
            'image' => $arrangement['image_url'],
            'quantity' => 1 // كمية المنتج في السلة, اشارة الاسناد هاي عشان بتعامل مع مصفوفة عادية مش اوبجكت
        ];
    }
}

header("Location: index.php");
?>