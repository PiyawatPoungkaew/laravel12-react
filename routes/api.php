<?php

use Illuminate\Support\Facades\Route;
use App\Models\Book;

Route::get('/books', function () {
    $books = Book::all();
    return response()->json($books);
});
use App\Http\Controllers\Api\ProductController;

Route::apiResource('product', ProductController::class);
use App\Http\Controllers\ProjectController;

Route::apiResource('projects', ProjectController::class);
use App\Models\Employee;

Route::get('/employees', function () {
    return response()->json(Employee::all());
});