<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Book;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        Book::create([
            'title' => 'Harry Potter',
            'author' => 'J.K. Rowling',
            'year' => 1997,
            'price' => 350,
            'stock' => 10,
        ]);

        Book::create([
            'title' => 'Sapiens',
            'author' => 'Yuval Noah Harari',
            'year' => 2011,
            'price' => 420,
            'stock' => 5,
        ]);

        Book::create([
            'title' => 'Atomic Habits',
            'author' => 'James Clear',
            'year' => 2018,
            'price' => 380,
            'stock' => 8,
        ]);
    }
}