<?php

namespace App\Console\Commands;

use App\Models\CartItem;
use App\Mail\DailySalesReportMail;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class SendDailySalesReport extends Command
{
    protected $signature = 'report:daily-sales';
    protected $description = 'Send daily sales report to admin';

    public function handle()
    {
        $sales = CartItem::whereDate('created_at', today())
            ->with('product')
            ->get();

        $totalRevenue = $sales->sum(function ($item) {
            return $item->quantity * $item->product->price;
        });

        Mail::to('admin@example.com')->send(
            new DailySalesReportMail($sales, $totalRevenue)
        );

        $this->info('Daily sales report sent!');
    }
}