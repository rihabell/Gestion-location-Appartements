<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appartement;
use App\Models\Paiement;
use App\Models\Reservation;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $query = Reservation::with(['locataire', 'appartement', 'paiement']);

        if (!$request->user()->isAdmin()) {
            $query->where('locataire_id', $request->user()->id);
        }

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }

        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    public function show(Request $request, Reservation $reservation)
    {
        if (!$request->user()->isAdmin() && $reservation->locataire_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        return response()->json($reservation->load(['locataire', 'appartement', 'paiement']));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'appartement_id' => 'required|exists:appartements,id',
            'date_debut' => 'required|date|after_or_equal:today',
            'date_fin' => 'required|date|after:date_debut',
        ]);

        $appartement = Appartement::findOrFail($data['appartement_id']);

        if (!$appartement->statut_disponible) {
            return response()->json(['message' => 'Cet appartement n\'est pas disponible.'], 422);
        }

        $overlap = Reservation::where('appartement_id', $data['appartement_id'])
            ->whereIn('statut', ['confirmee', 'en_attente'])
            ->where(function ($q) use ($data) {
                $q->whereBetween('date_debut', [$data['date_debut'], $data['date_fin']])
                    ->orWhereBetween('date_fin', [$data['date_debut'], $data['date_fin']])
                    ->orWhere(function ($q2) use ($data) {
                        $q2->where('date_debut', '<=', $data['date_debut'])
                            ->where('date_fin', '>=', $data['date_fin']);
                    });
            })->exists();

        if ($overlap) {
            return response()->json(['message' => 'Ces dates ne sont pas disponibles.'], 422);
        }

        $locataireId = $request->user()->isAdmin() && $request->filled('locataire_id')
            ? $request->locataire_id
            : $request->user()->id;

        $reservation = Reservation::create([
            'locataire_id' => $locataireId,
            'appartement_id' => $data['appartement_id'],
            'date_debut' => $data['date_debut'],
            'date_fin' => $data['date_fin'],
            'statut' => 'en_attente',
        ]);

        $jours = Carbon::parse($data['date_debut'])->diffInDays(Carbon::parse($data['date_fin']));
        $montant = max(1, $jours) * $appartement->prix;

        Paiement::create([
            'reservation_id' => $reservation->id,
            'montant' => $montant,
            'statut' => 'impaye',
        ]);

        return response()->json($reservation->load(['appartement', 'paiement']), 201);
    }

    public function update(Request $request, Reservation $reservation)
    {
        if (!$request->user()->isAdmin() && $reservation->locataire_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $data = $request->validate([
            'date_debut' => 'sometimes|date',
            'date_fin' => 'sometimes|date|after:date_debut',
            'statut' => 'sometimes|in:en_attente,confirmee,annulee,terminee',
        ]);

        if (!$request->user()->isAdmin()) {
            unset($data['statut']);
        }

        $reservation->update($data);

        if (isset($data['statut']) && $data['statut'] === 'confirmee') {
            $reservation->appartement->update(['statut_disponible' => false]);
        }

        if (isset($data['statut']) && in_array($data['statut'], ['annulee', 'terminee'])) {
            $reservation->appartement->update(['statut_disponible' => true]);
        }

        return response()->json($reservation->load(['locataire', 'appartement', 'paiement']));
    }

    public function destroy(Request $request, Reservation $reservation)
    {
        if (!$request->user()->isAdmin() && $reservation->locataire_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $reservation->update(['statut' => 'annulee']);
        $reservation->appartement->update(['statut_disponible' => true]);

        return response()->json(['message' => 'Réservation annulée.']);
    }
}
