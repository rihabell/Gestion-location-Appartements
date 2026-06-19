# Application de Gestion de Location d'Appartements

Application web complète pour la gestion d'un parc immobilier : appartements, locataires, réservations et paiements simulés.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Back-end | PHP Laravel 12 + Sanctum |
| Front-end | React 18 + Vite + Bootstrap 5 |
| Base de données | MySQL |
| API | REST JSON |

## Palette de couleurs (Sherwin-Williams)

| Couleur | Code | Usage |
|---------|------|-------|
| Ripe Olive | `#4E5E4A` | Navbar, boutons, titres |
| Clary Sage | `#A5B09A` | En-têtes, accents |
| Alabaster | `#F2F0E6` | Fond de page |
| Accessible Beige | `#D1C9BC` | Bordures, tableaux |

## Prérequis

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8+

## Installation

### 1. Base de données

**Option A — SQLite (démarrage rapide, déjà configuré)**

Le projet inclut `backend/database/database.sqlite`. Aucune configuration supplémentaire.

**Option B — MySQL (recommandé pour la production)**

```sql
CREATE DATABASE gestion_location CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Dans `backend/.env` :

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=gestion_location
DB_USERNAME=root
DB_PASSWORD=votre_mot_de_passe
```

### 2. Back-end Laravel

```powershell
cd backend
copy .env.example .env
composer install
php artisan key:generate
```

Configurez `.env` si vous utilisez MySQL (voir ci-dessus).

Puis lancez les migrations et les seeders :

```powershell
php artisan migrate --seed
php artisan serve --port=8001
```

L'API sera disponible sur `http://127.0.0.1:8001`

> **Note :** utilisez le port `8001` si le port `8000` est déjà occupé par un autre projet.

### 3. Front-end React

```powershell
cd frontend
copy .env.example .env
npm install
npm run dev
```

L'application sera disponible sur `http://127.0.0.1:5173` (ou le port affiché par Vite)

Assurez-vous que `frontend/.env` pointe vers l'API :

```
VITE_API_URL=http://127.0.0.1:8001/api
```

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@location.fr | password |
| Locataire | marie.dupont@email.fr | password |

## Fonctionnalités

### Admin
- Dashboard avec statistiques (appartements libres/occupés, revenu simulé, locataires)
- CRUD appartements et locataires
- Gestion des réservations et paiements

### Locataire
- Consultation et filtrage des appartements
- Création de réservations
- Paiement simulé par carte bancaire
- Suivi des réservations et paiements

## Sécurité

- Hash des mots de passe (bcrypt)
- Validation des formulaires côté serveur
- Protection des routes par middleware (`auth:sanctum`, `admin`)
- Authentification JWT via Laravel Sanctum

## Structure du projet

```
gestion-location-appartements/
├── backend/          # API Laravel
│   ├── app/
│   ├── database/
│   └── routes/api.php
├── frontend/         # Application React
│   └── src/
└── README.md
```

## API Endpoints principaux

| Méthode | Route | Description |
|---------|-------|-------------|
| POST | /api/login | Connexion |
| POST | /api/register | Inscription locataire |
| GET | /api/appartements | Liste avec filtres |
| POST | /api/reservations | Créer une réservation |
| POST | /api/paiements/{id}/simulate | Paiement simulé |
| GET | /api/dashboard/stats | Statistiques admin |
