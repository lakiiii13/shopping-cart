<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Product;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
        ]);

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        Product::create(['name' => 'MacBook Pro 16"', 'price' => 2499.99, 'stock_quantity' => 15]);
        Product::create(['name' => 'iPhone 15 Pro', 'price' => 999.99, 'stock_quantity' => 3]);
        Product::create(['name' => 'AirPods Pro', 'price' => 249.99, 'stock_quantity' => 25]);
        Product::create(['name' => 'iPad Air', 'price' => 599.99, 'stock_quantity' => 4]);
        Product::create(['name' => 'Apple Watch Series 9', 'price' => 399.99, 'stock_quantity' => 20]);
        Product::create(['name' => 'Magic Keyboard', 'price' => 99.99, 'stock_quantity' => 2]);
        Product::create(['name' => 'Magic Mouse', 'price' => 79.99, 'stock_quantity' => 30]);
        Product::create(['name' => 'Studio Display', 'price' => 1599.99, 'stock_quantity' => 8]);
        Product::create(['name' => 'AirTag 4-pack', 'price' => 99.99, 'stock_quantity' => 50]);
        Product::create(['name' => 'HomePod mini', 'price' => 99.99, 'stock_quantity' => 1]);
    }
}