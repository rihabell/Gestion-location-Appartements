<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'API Gestion Location Appartements',
        'version' => '1.0',
    ]);
});
