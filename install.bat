@echo off
echo ========================================
echo  Installation Gestion Location
echo ========================================

echo.
echo [1/4] Installation backend Laravel...
cd backend
if not exist vendor (
    composer install
)
if not exist .env (
    copy .env.example .env
    php artisan key:generate
)
echo.
echo [2/4] Migrations et donnees de test...
php artisan migrate --seed --force
cd ..

echo.
echo [3/4] Installation frontend React...
cd frontend
if not exist node_modules (
    npm install
)
if not exist .env (
    copy .env.example .env
)
cd ..

echo.
echo [4/4] Installation terminee !
echo.
echo Demarrez l'application :
echo   Terminal 1: cd backend ^&^& php artisan serve
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Comptes demo:
echo   Admin: admin@location.fr / password
echo   Locataire: marie.dupont@email.fr / password
pause
