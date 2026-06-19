<?php

use App\Http\Controllers\Api\AppartementController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\LocataireController;
use App\Http\Controllers\Api\PaiementController;
use App\Http\Controllers\Api\ReservationController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::get('/appartements', [AppartementController::class, 'index']);
Route::get('/appartements/{appartement}', [AppartementController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::get('/reservations', [ReservationController::class, 'index']);
    Route::get('/reservations/{reservation}', [ReservationController::class, 'show']);
    Route::post('/reservations', [ReservationController::class, 'store']);
    Route::put('/reservations/{reservation}', [ReservationController::class, 'update']);
    Route::delete('/reservations/{reservation}', [ReservationController::class, 'destroy']);

    Route::get('/paiements', [PaiementController::class, 'index']);
    Route::post('/paiements/{paiement}/simulate', [PaiementController::class, 'simulate']);

    Route::middleware('admin')->group(function () {
        Route::post('/appartements', [AppartementController::class, 'store']);
        Route::put('/appartements/{appartement}', [AppartementController::class, 'update']);
        Route::delete('/appartements/{appartement}', [AppartementController::class, 'destroy']);

        Route::apiResource('locataires', LocataireController::class);

        Route::put('/paiements/{paiement}/status', [PaiementController::class, 'updateStatus']);

        Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    });
});
