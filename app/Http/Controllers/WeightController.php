<?php

namespace App\Http\Controllers;

use App\Models\Weight;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WeightController extends Controller
{
    public function index()
    {
     return Inertia::render('Quiz6', ['weights' => Weight::orderBy('date')->get()]);
    }

    public function store(Request $request)
    {
        $data = $request->validate(['weight'=>'required|numeric|min:1','date'=>'required|date']);
        Weight::create($data);
        return redirect()->back();
    }

    public function update(Request $request, Weight $weight)
    {
        $data = $request->validate(['weight'=>'required|numeric|min:1','date'=>'required|date']);
        $weight->update($data);
        return redirect()->back();
    }

    public function destroy(Weight $weight)
    {
        $weight->delete();
        return redirect()->back();
    }
}