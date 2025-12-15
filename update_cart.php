<?php
session_start();

$index = $_POST["index"];
$action = $_POST["action"];

if (isset($_SESSION["cart"][$index])) {
    if ($action == "increase") {
        $_SESSION["cart"][$index]['quantity'] += 1;
    } else if ($action == "decrease") {
        $_SESSION["cart"][$index]['quantity'] -= 1;
        
        // احذف العنصر اذا صارت الكمية 0
        if ($_SESSION["cart"][$index]['quantity'] <= 0) {
            unset($_SESSION["cart"][$index]);
            // خطوة ممكن الاستغناء عنها لكن حطيتها, ترتيب عناصر المصفوفة بدون اي فجوات
            $_SESSION["cart"] = array_values($_SESSION["cart"]);// زي ما حكالنا الدكتور اذا ضل عنصر فاضي في المصفوفة وبعده في عناصر رح تصير مصيبة اذا لفينا عليها بلوب, لانه رح يصير ايرور الاحسن استخدم هذا الميثود يلي بشيل الفراغات او بعمل مصفوفة جديدة
        }
    }
}

header("location: cart.php");
?>