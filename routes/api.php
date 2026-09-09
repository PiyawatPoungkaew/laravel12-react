<?php

use Illuminate\Support\Facades\Route;
use App\Models\Book;

Route::get('/books', function () {
    $books = Book::all();
    return response()->json($books);
});
use App\Http\Controllers\Api\ProductController;

Route::apiResource('product', ProductController::class);