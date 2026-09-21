<?php

use App\Http\Controllers\ProfileController;
use App\Models\Product;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
Route::get('/hello-teacher', function () {
    return Inertia::render('HelloTeacher');
})->name('hello-teacher');


Route::get('/about-page', function () {
    return Inertia::render('AboutPage');
})->name('about-page');

Route::get('/home-page', function () {
    return Inertia::render('HomePage');
})->name('home-page');

Route::get('/bootstrap', function () {
    return Inertia::render('BootstrapContent');
})->name('bootstrap');
Route::get('/circle', function () {
    return Inertia::render('Circle');
})->name('circle');
//routes/web.php
Route::get('/counter', function () {
    return Inertia::render('Counter');
})->name('counter');
//routes/web.php
Route::get('/form-example', function () {
    return Inertia::render('FormExample');
})->name('form-example');
//routes/web.php
Route::get('/list-manager', function () {
    return Inertia::render('ListManager');
})->name('list-manager');
//routes/web.php
Route::get('/infinite-scroll', function () {
    return Inertia::render('InfiniteScrollExample');
})->name('infinite-scroll');
Route::get('/quiz3', function () {
    return inertia('Quiz3');
})->name('quiz3');

// routes/web.php
// use App\Models\Product;
Route::get('/product', function () {
    $products =Product::all();
    return Inertia::render('ProductList', compact('products') );
})->name('product');
Route::get('/product-others', function () {
    return Inertia::render('ProductOthers');
})->name('product-others');
Route::get('/product-others', function () {
    return Inertia::render('ProductOthers');
})->name('product-others');Route::get('/quiz4', function () {
    return Inertia::render('Quiz4');
})->name('quiz4');

use App\Http\Controllers\WeightController;

Route::get('/weights', [WeightController::class, 'index']);
Route::post('/weights', [WeightController::class, 'store']);
Route::put('/weights/{weight}', [WeightController::class, 'update']);
Route::delete('/weights/{weight}', [WeightController::class, 'destroy']);
Route::get('/projects', function () {
    return Inertia::render('ProjectList');
})->name('projects');