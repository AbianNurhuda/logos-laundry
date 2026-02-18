<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ServiceCategory;

class ServiceController extends Controller
{
    public function index()
    {
        // Return categories with their active services
        $categories = ServiceCategory::with(['services' => function($query) {
            $query->where('active', true);
        }])->get();

        return response()->json($categories);
    }
}
