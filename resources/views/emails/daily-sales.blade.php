<!DOCTYPE html>
<html>
<head>
    <title>Daily Sales Report</title>
</head>
<body>
    <h2>📊 Daily Sales Report - {{ today()->format('F d, Y') }}</h2>
    <p><strong>Total Revenue:</strong> ${{ number_format($totalRevenue, 2) }}</p>
    
    <h3>Products Sold Today:</h3>
    @if($sales->count() > 0)
        <table border="1" cellpadding="10">
            <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
            </tr>
            @foreach($sales as $item)
            <tr>
                <td>{{ $item->product->name }}</td>
                <td>{{ $item->quantity }}</td>
                <td>${{ number_format($item->product->price, 2) }}</td>
                <td>${{ number_format($item->quantity * $item->product->price, 2) }}</td>
            </tr>
            @endforeach
        </table>
    @else
        <p>No sales recorded today.</p>
    @endif
</body>
</html>