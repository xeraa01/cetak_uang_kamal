<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();

            // Setiap transaksi dimiliki satu akun
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Jenis transaksi: pemasukan atau pengeluaran
            $table->enum('type', ['income', 'expense']);

            // Nominal transaksi dalam rupiah
            $table->unsignedBigInteger('amount');

            $table->string('category', 100);
            $table->string('note', 255)->nullable();
            $table->date('date');

            $table->timestamps();

            $table->index(['user_id', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};