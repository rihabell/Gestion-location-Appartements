<?php

namespace Database\Seeders;

use App\Models\Appartement;
use App\Models\Locataire;
use App\Models\Paiement;
use App\Models\Reservation;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Locataire::where('email', 'admin@location.fr')->delete();

        Locataire::updateOrCreate(
            ['email' => 'rihab@admine.resi'],
            [
                'nom' => 'Rihab',
                'prenom' => 'Admin',
                'password' => Hash::make('rihab123'),
                'telephone' => '+212779199063',
                'role' => 'admin',
            ]
        );

        $locataire = Locataire::updateOrCreate(
            ['email' => 'marie.dupont@email.fr'],
            [
                'nom' => 'Dupont',
                'prenom' => 'Marie',
                'password' => Hash::make('password'),
                'telephone' => '0612345678',
                'role' => 'locataire',
            ]
        );

        Locataire::updateOrCreate(
            ['email' => 'jean.martin@email.fr'],
            [
                'nom' => 'Martin',
                'prenom' => 'Jean',
                'password' => Hash::make('password'),
                'telephone' => '0698765432',
                'role' => 'locataire',
            ]
        );

        $appartements = [
            [
                'titre' => 'Studio moderne Gueliz',
                'adresse' => '12 Avenue Mohammed V, Marrakech',
                'type' => 'Studio',
                'prix' => 4500.00,
                'statut_disponible' => true,
                'description' => 'Studio rénové de 28 m², climatisation, cuisine équipée, proche commerces Gueliz.',
                'image_url' => 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
            ],
            [
                'titre' => 'Appartement T2 avec terrasse',
                'adresse' => '45 Boulevard d\'Anfa, Casablanca',
                'type' => 'T2',
                'prix' => 7500.00,
                'statut_disponible' => true,
                'description' => 'T2 lumineux de 60 m², terrasse, séjour spacieux, quartier résidentiel calme.',
                'image_url' => 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
            ],
            [
                'titre' => 'T3 familial Agdal',
                'adresse' => '8 Rue Oqba Ibn Nafia, Rabat',
                'type' => 'T3',
                'prix' => 9500.00,
                'statut_disponible' => false,
                'description' => 'Grand T3 de 85 m², deux chambres, parking, proche écoles et transports.',
                'image_url' => 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
            ],
            [
                'titre' => 'Loft design centre-ville',
                'adresse' => '23 Avenue Hassan II, Fès',
                'type' => 'Loft',
                'prix' => 11000.00,
                'statut_disponible' => true,
                'description' => 'Loft atypique de 95 m², hauteur sous plafond, finitions haut de gamme.',
                'image_url' => 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
            ],
            [
                'titre' => 'T1 meublé étudiant',
                'adresse' => '5 Rue Ibn Sina, Tanger',
                'type' => 'T1',
                'prix' => 3500.00,
                'statut_disponible' => true,
                'description' => 'T1 entièrement meublé, idéal étudiant, proche université et gare.',
                'image_url' => 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
            ],
            [
                'titre' => 'Studio vue mer',
                'adresse' => '18 Corniche, Agadir',
                'type' => 'Studio',
                'prix' => 5200.00,
                'statut_disponible' => true,
                'description' => 'Studio avec vue mer, 32 m², résidence sécurisée, piscine commune.',
                'image_url' => 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
            ],
        ];

        Appartement::query()->delete();

        foreach ($appartements as $data) {
            Appartement::create($data);
        }

        Reservation::query()->delete();
        Paiement::query()->delete();

        $t3 = Appartement::where('type', 'T3')->first();

        if ($t3 && $locataire) {
            $reservation = Reservation::create([
                'locataire_id' => $locataire->id,
                'appartement_id' => $t3->id,
                'date_debut' => now()->subDays(10),
                'date_fin' => now()->addMonths(6),
                'statut' => 'confirmee',
            ]);

            Paiement::create([
                'reservation_id' => $reservation->id,
                'montant' => 57000.00,
                'date_paiement' => now()->subDays(9),
                'statut' => 'paye',
                'numero_carte_masque' => '**** **** **** 4242',
            ]);
        }
    }
}
