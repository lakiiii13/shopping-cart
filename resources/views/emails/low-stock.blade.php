<!DOCTYPE html>
<html>
<head>
    <title>Low Stock Alert</title>
</head>
<body>
    <h2>⚠️ Low Stock Alert</h2>
    <p>The following product is running low on stock:</p>
    <ul>
        <li><strong>Product:</strong> {{ $product->name }}</li>
        <li><strong>Current Stock:</strong> {{ $product->stock_quantity }} units</li>
        <li><strong>Price:</strong> ${{ number_format($product->price, 2) }}</li>
    </ul>
    <p>Please restock this item as soon as possible.</p>
</body>
</html>