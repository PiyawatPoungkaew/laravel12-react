<?php

use Illuminate\Support\Facades\Route;
use App\Models\Book;

Route::get('/books', function () {
    $books = Book::all();
    return response()->json($books);
});
