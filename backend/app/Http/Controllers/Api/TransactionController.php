<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TransactionController extends Controller
{
    // Mengambil transaksi milik pengguna yang sedang login
    public function index(Request $request)
    {
        $transactions = $request->user()
            ->transactions()
            ->orderByDesc('date')
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'transactions' => $transactions,
        ]);
    }

    // Menyimpan transaksi baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:income,expense',
            'amount' => 'required|integer|min:1|max:999999999999',
            'category' => 'required|string|max:100',
            'note' => 'nullable|string|max:255',
            'date' => 'required|date_format:Y-m-d',
        ]);

        $transaction = $request->user()
            ->transactions()
            ->create($validated);

        return response()->json([
            'message' => 'Transaksi berhasil disimpan.',
            'transaction' => $transaction,
        ], 201);
    }

    // Menghapus transaksi milik pengguna yang sedang login
    public function destroy(Request $request, int $id)
    {
        $transaction = $request->user()
            ->transactions()
            ->findOrFail($id);

        $transaction->delete();

        return response()->json([
            'message' => 'Transaksi berhasil dihapus.',
        ]);
    }
}
