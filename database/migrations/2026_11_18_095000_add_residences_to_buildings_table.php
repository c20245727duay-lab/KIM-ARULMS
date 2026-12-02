<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    private const BUILDINGS = [
        'Pearl Residences',
        'Amaia Residences',
        'Mesavirre Garden Residences',
        'Park INN Radison',
    ];

    public function up(): void
    {
        $now = now();

        DB::table('buildings')->insertOrIgnore(
            array_map(
                fn (string $name) => [
                    'building_block' => $name,
                    'created_at' => $now,
                    'updated_at' => $now,
                ],
                self::BUILDINGS
            )
        );
    }

    public function down(): void
    {
        // Keep building records on rollback so existing units remain attached.
    }
};
