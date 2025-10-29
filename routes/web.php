<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware('auth')->group(function () {
     Route::group(['prefix' => 'user', 'as' => 'user.'], function () {
        Route::get('/', [App\Http\Controllers\Panel\UserController::class, 'index'])->name('index');
        Route::get('/create', [App\Http\Controllers\Panel\UserController::class, 'create'])->name('create');
        Route::post('/', [App\Http\Controllers\Panel\UserController::class, 'store'])->name('store');
        Route::get('/{user}/edit', [App\Http\Controllers\Panel\UserController::class, 'edit'])->name('edit');
        Route::put('/{user}', [App\Http\Controllers\Panel\UserController::class, 'update'])->name('update');
        Route::delete('/{user}', [App\Http\Controllers\Panel\UserController::class, 'destroy'])->name('destroy');
    });

    Route::group(['prefix' => 'role', 'as' => 'role.'], function () {
        Route::get('/', [App\Http\Controllers\Panel\RoleController::class, 'index'])->name('index');
        Route::get('/create', [App\Http\Controllers\Panel\RoleController::class, 'create'])->name('create');
        Route::post('/', [App\Http\Controllers\Panel\RoleController::class, 'store'])->name('store');
        Route::get('/{role}/edit', [App\Http\Controllers\Panel\RoleController::class, 'edit'])->name('edit');
        Route::put('/{role}', [App\Http\Controllers\Panel\RoleController::class, 'update'])->name('update');
        Route::delete('/{role}', [App\Http\Controllers\Panel\RoleController::class, 'destroy'])->name('destroy');
    });

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';
