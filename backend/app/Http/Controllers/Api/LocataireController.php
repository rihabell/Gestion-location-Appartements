<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Locataire;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class LocataireController extends Controller
{
    public function index(Request $request)
    {
        $query = Locataire::query();

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nom', 'like', "%{$search}%")
                    ->orWhere('prenom', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        return response()->json($query->orderBy('nom')->get());
    }

    public function show(Locataire $locataire)
    {
        return response()->json($locataire);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'required|email|unique:locataires,email',
            'password' => 'required|string|min:6',
            'telephone' => 'nullable|string|max:20',
            'role' => 'in:admin,locataire',
        ]);

        $data['password'] = Hash::make($data['password']);
        $data['role'] = $data['role'] ?? 'locataire';

        $locataire = Locataire::create($data);

        return response()->json($locataire, 201);
    }

    public function update(Request $request, Locataire $locataire)
    {
        $data = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'prenom' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:locataires,email,'.$locataire->id,
            'password' => 'nullable|string|min:6',
            'telephone' => 'nullable|string|max:20',
            'role' => 'sometimes|in:admin,locataire',
        ]);

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $locataire->update($data);

        return response()->json($locataire);
    }

    public function destroy(Locataire $locataire)
    {
        if ($locataire->id === auth()->id()) {
            return response()->json(['message' => 'Impossible de supprimer votre propre compte.'], 422);
        }

        $locataire->delete();

        return response()->json(['message' => 'Locataire supprimé.']);
    }
}
