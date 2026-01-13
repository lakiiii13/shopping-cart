import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { ShoppingCart, Plus, Minus, Trash2, X } from 'lucide-react';

export default function Shop({ auth, products, cartItems }) {
    const [cartOpen, setCartOpen] = useState(false);

    const addToCart = (productId) => {
        router.post('/cart', {
            product_id: productId,
            quantity: 1,
        });
    };

    const updateQuantity = (cartItemId, newQuantity) => {
        if (newQuantity < 1) return;
        router.put(`/cart/${cartItemId}`, {
            quantity: newQuantity,
        });
    };

    const removeFromCart = (cartItemId) => {
        router.delete(`/cart/${cartItemId}`);
    };

    const subtotal = cartItems.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
    }, 0);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Shop
                    </h2>
                    <button
                        onClick={() => setCartOpen(true)}
                        className="relative inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700"
                    >
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        Cart ({cartItems.length})
                    </button>
                </div>
            }
        >
            <Head title="Shop" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {product.name}
                                        </h3>
                                        {product.stock_quantity < 5 && (
                                            <span className="px-2 py-1 text-xs font-medium text-orange-600 bg-orange-100 rounded-full">
                                                Low Stock
                                            </span>
                                        )}
                                    </div>
                                    
                                    <div className="mb-4">
                                        <span className="text-2xl font-bold text-gray-900">
                                            ${product.price}
                                        </span>
                                    </div>

                                    <div className="text-sm text-gray-500 mb-4">
                                        Stock: {product.stock_quantity} units
                                    </div>

                                    <button
                                        onClick={() => addToCart(product.id)}
                                        disabled={product.stock_quantity === 0}
                                        className="w-full py-2 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Cart Slide-over */}
            {cartOpen && (
                <div className="fixed inset-0 overflow-hidden z-50">
                    <div className="absolute inset-0 overflow-hidden">
                        <div
                            className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                            onClick={() => setCartOpen(false)}
                        />

                        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
                            <div className="w-screen max-w-md">
                                <div className="h-full flex flex-col bg-white shadow-xl">
                                    <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                                        <div className="flex items-start justify-between mb-6">
                                            <h2 className="text-lg font-medium text-gray-900">
                                                Shopping Cart
                                            </h2>
                                            <button
                                                onClick={() => setCartOpen(false)}
                                                className="ml-3 h-7 flex items-center"
                                            >
                                                <X className="h-6 w-6 text-gray-400 hover:text-gray-500" />
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            {cartItems.length === 0 ? (
                                                <p className="text-gray-500 text-center py-8">
                                                    Your cart is empty
                                                </p>
                                            ) : (
                                                cartItems.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="flex items-center gap-4 py-4 border-b"
                                                    >
                                                        <div className="flex-1">
                                                            <h3 className="text-sm font-medium text-gray-900">
                                                                {item.product.name}
                                                            </h3>
                                                            <p className="text-sm text-gray-500">
                                                                ${item.product.price}
                                                            </p>
                                                        </div>

                                                        <div className="flex items-center gap-2">
                                                            <button
                                                                onClick={() =>
                                                                    updateQuantity(
                                                                        item.id,
                                                                        item.quantity - 1
                                                                    )
                                                                }
                                                                className="p-1 rounded hover:bg-gray-100"
                                                            >
                                                                <Minus className="w-4 h-4" />
                                                            </button>
                                                            <span className="w-8 text-center">
                                                                {item.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() =>
                                                                    updateQuantity(
                                                                        item.id,
                                                                        item.quantity + 1
                                                                    )
                                                                }
                                                                className="p-1 rounded hover:bg-gray-100"
                                                            >
                                                                <Plus className="w-4 h-4" />
                                                            </button>
                                                        </div>

                                                        <button
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>

                                    {cartItems.length > 0 && (
                                        <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                                            <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                                                <p>Subtotal</p>
                                                <p>${subtotal.toFixed(2)}</p>
                                            </div>
                                            <button className="w-full bg-gray-900 text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                                                Checkout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}