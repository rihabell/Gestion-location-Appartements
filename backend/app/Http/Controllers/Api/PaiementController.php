<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paiement;
use App\Models\Reservation;
use Illuminate\Http\Request;

class PaiementController extends Controller
{
    public function index(Request $request)
    {
        $query = Paiement::with(['reservation.appartement', 'reservation.locataire']);

        if (!$request->user()->isAdmin()) {
            $query->whereHas('reservation', function ($q) use ($request) {
                $q->where('locataire_id', $request->user()->id);
            });
        }

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    public function simulate(Request $request, Paiement $paiement)
    {
        $reservation = $paiement->reservation;

        if (!$request->user()->isAdmin() && $reservation->locataire_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $data = $request->validate([
            'numero_carte' => 'required|string|size:16',
            'date_expiration' => 'required|string|regex:/^\d{2}\/\d{2}$/',
            'cvv' => 'required|string|size:3',
        ]);

        if ($paiement->statut === 'paye') {
            return response()->json(['message' => 'Ce paiement est déjà effectué.'], 422);
        }

        $masque = '**** **** **** '.substr($data['numero_carte'], -4);

        $paiement->update([
            'statut' => 'paye',
            'date_paiement' => now(),
            'numero_carte_masque' => $masque,
        ]);

        $reservation->update(['statut' => 'confirmee']);
        $reservation->appartement->update(['statut_disponible' => false]);

        return response()->json([
            'message' => 'Paiement simulé avec succès.',
            'paiement' => $paiement->fresh()->load('reservation.appartement'),
        ]);
    }

    public function updateStatus(Request $request, Paiement $paiement)
    {
        $data = $request->validate([
            'statut' => 'required|in:paye,impaye',
        ]);

        $paiement->update([
            'statut' => $data['statut'],
            'date_paiement' => $data['statut'] === 'paye' ? now() : null,
        ]);

        return response()->json($paiement->load('reservation'));
    }
}
