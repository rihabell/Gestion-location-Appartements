<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appartement extends Model
{
    use HasFactory;

    protected $fillable = [
        'titre',
        'adresse',
        'type',
        'prix',
        'statut_disponible',
        'description',
        'image_url',
    ];

    protected function casts(): array
    {
        return [
            'prix' => 'decimal:2',
            'statut_disponible' => 'boolean',
        ];
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}
