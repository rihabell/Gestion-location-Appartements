<?php

return [
    'defaults' => [
        'guard' => env('AUTH_GUARD', 'web'),
        'passwords' => env('AUTH_PASSWORD_BROKER', 'locataires'),
    ],

    'guards' => [
        'web' => [
            'driver' => 'session',
            'provider' => 'locataires',
        ],
        'sanctum' => [
            'driver' => 'sanctum',
            'provider' => 'locataires',
        ],
    ],

    'providers' => [
        'locataires' => [
            'driver' => 'eloquent',
            'model' => App\Models\Locataire::class,
        ],
    ],

    'passwords' => [
        'locataires' => [
            'provider' => 'locataires',
            'table' => env('AUTH_PASSWORD_RESET_TOKEN_TABLE', 'password_reset_tokens'),
            'expire' => 60,
            'throttle' => 60,
        ],
    ],

    'password_timeout' => env('AUTH_PASSWORD_TIMEOUT', 10800),
];
