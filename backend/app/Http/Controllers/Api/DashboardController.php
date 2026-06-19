<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appartement;
use App\Models\Locataire;
use App\Models\Paiement;
use App\Models\Reservation;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $appartementsLibres = Appartement::where('statut_disponible', true)->count();
        $appartementsOccupes = Appartement::where('statut_disponible', false)->count();
        $totalLocataires = Locataire::where('role', 'locataire')->count();
        $revenuSimule = Paiement::where('statut', 'paye')->sum('montant');
        $reservationsActives = Reservation::whereIn('statut', ['en_attente', 'confirmee'])->count();
        $paiementsEnAttente = Paiement::where('statut', 'impaye')->count();

        return response()->json([
            'appartements_libres' => $appartementsLibres,
            'appartements_occupes' => $appartementsOccupes,
            'total_locataires' => $totalLocataires,
            'revenu_simule' => (float) $revenuSimule,
            'reservations_actives' => $reservationsActives,
            'paiements_en_attente' => $paiementsEnAttente,
            'total_appartements' => Appartement::count(),
        ]);
    }
}
