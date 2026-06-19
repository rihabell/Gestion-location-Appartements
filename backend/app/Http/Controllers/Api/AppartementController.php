<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appartement;
use Illuminate\Http\Request;

class AppartementController extends Controller
{
    public function index(Request $request)
    {
        $query = Appartement::query();

        if ($request->filled('search')) {
            $this->applySmartSearch($query, $request->search);
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('disponible')) {
            $query->where('statut_disponible', filter_var($request->disponible, FILTER_VALIDATE_BOOLEAN));
        }

        if ($request->filled('prix_min')) {
            $query->where('prix', '>=', $request->prix_min);
        }

        if ($request->filled('prix_max')) {
            $query->where('prix', '<=', $request->prix_max);
        }

        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    /**
     * Recherche intelligente : chaque mot doit correspondre à au moins un champ.
     */
    private function applySmartSearch($query, string $search): void
    {
        $terms = array_filter(preg_split('/\s+/u', trim($search)));

        $synonyms = [
            'studio' => 'Studio',
            't1' => 'T1',
            'f1' => 'T1',
            't2' => 'T2',
            'f2' => 'T2',
            't3' => 'T3',
            'f3' => 'T3',
            'loft' => 'Loft',
            'disponible' => 'disponible',
            'libre' => 'disponible',
            'occupe' => 'occupé',
            'occupé' => 'occupé',
        ];

        foreach ($terms as $term) {
            $normalized = mb_strtolower($term);
            $query->where(function ($q) use ($term, $normalized, $synonyms) {
                $like = '%'.$term.'%';

                $q->where('titre', 'like', $like)
                    ->orWhere('adresse', 'like', $like)
                    ->orWhere('type', 'like', $like)
                    ->orWhere('description', 'like', $like);

                if (isset($synonyms[$normalized])) {
                    $mapped = $synonyms[$normalized];
                    if ($mapped === 'disponible') {
                        $q->orWhere('statut_disponible', true);
                    } elseif ($mapped === 'occupé') {
                        $q->orWhere('statut_disponible', false);
                    } else {
                        $q->orWhere('type', $mapped);
                    }
                }

                if (is_numeric($term)) {
                    $price = (float) $term;
                    $q->orWhereBetween('prix', [$price * 0.8, $price * 1.2])
                        ->orWhere('prix', '<=', $price);
                }
            });
        }
    }

    public function show(Appartement $appartement)
    {
        return response()->json($appartement);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre' => 'required|string|max:255',
            'adresse' => 'required|string|max:500',
            'type' => 'required|string|max:100',
            'prix' => 'required|numeric|min:0',
            'statut_disponible' => 'boolean',
            'description' => 'nullable|string',
            'image_url' => 'nullable|string|max:500',
        ]);

        $appartement = Appartement::create($data);

        return response()->json($appartement, 201);
    }

    public function update(Request $request, Appartement $appartement)
    {
        $data = $request->validate([
            'titre' => 'sometimes|string|max:255',
            'adresse' => 'sometimes|string|max:500',
            'type' => 'sometimes|string|max:100',
            'prix' => 'sometimes|numeric|min:0',
            'statut_disponible' => 'boolean',
            'description' => 'nullable|string',
            'image_url' => 'nullable|string|max:500',
        ]);

        $appartement->update($data);

        return response()->json($appartement);
    }

    public function destroy(Appartement $appartement)
    {
        $appartement->delete();

        return response()->json(['message' => 'Appartement supprimé.']);
    }
}
