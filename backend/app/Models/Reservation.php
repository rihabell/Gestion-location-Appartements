<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'locataire_id',
        'appartement_id',
        'date_debut',
        'date_fin',
        'statut',
    ];

    protected function casts(): array
    {
        return [
            'date_debut' => 'date',
            'date_fin' => 'date',
        ];
    }

    public function locataire()
    {
        return $this->belongsTo(Locataire::class);
    }

    public function appartement()
    {
        return $this->belongsTo(Appartement::class);
    }

    public function paiement()
    {
        return $this->hasOne(Paiement::class);
    }
}
