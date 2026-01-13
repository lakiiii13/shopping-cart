<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\CartItem;
use App\Jobs\SendLowStockAlert;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $products = Product::all();
        $cartItems = auth()->user()->cartItems()->with('product')->get();
        
        return Inertia::render('Shop', [
            'products' => $products,
            'cartItems' => $cartItems,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $product = Product::findOrFail($request->product_id);

        if ($product->stock_quantity < $request->quantity) {
            return back()->with('error', 'Not enough stock available');
        }

        $cartItem = CartItem::where('user_id', auth()->id())
            ->where('product_id', $request->product_id)
            ->first();

        if ($cartItem) {
            $cartItem->quantity += $request->quantity;
            $cartItem->save();
        } else {
            CartItem::create([
                'user_id' => auth()->id(),
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
            ]);
        }

        $product->decrement('stock_quantity', $request->quantity);

        if ($product->fresh()->stock_quantity < 5) {
            SendLowStockAlert::dispatch($product);
        }

        return back()->with('success', 'Product added to cart');
    }

    public function update(Request $request, CartItem $cartItem)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $difference = $request->quantity - $cartItem->quantity;
        $product = $cartItem->product;

        if ($difference > 0 && $product->stock_quantity < $difference) {
            return back()->with('error', 'Not enough stock available');
        }

        $cartItem->update(['quantity' => $request->quantity]);
        
        if ($difference > 0) {
            $product->decrement('stock_quantity', $difference);
        } else {
            $product->increment('stock_quantity', abs($difference));
        }

        if ($product->fresh()->stock_quantity < 5) {
            SendLowStockAlert::dispatch($product);
        }

        return back()->with('success', 'Cart updated');
    }

    public function destroy(CartItem $cartItem)
    {
        if ($cartItem->user_id !== auth()->id()) {
            abort(403);
        }

        $product = $cartItem->product;
        $product->increment('stock_quantity', $cartItem->quantity);
        
        $cartItem->delete();

        return back()->with('success', 'Item removed from cart');
    }
}