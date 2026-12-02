<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (!Schema::hasTable('apartment_units')) {
            return;
        }

        if (!Schema::hasColumn('apartment_units', 'monthly_rent')) {
            Schema::table('apartment_units', function (Blueprint $table) {
                $table->decimal('monthly_rent', 10, 2)->default(0);
            });
        }

        DB::table('apartment_units')
            ->whereNull('monthly_rent')
            ->update(['monthly_rent' => 0]);
    }

    public function down(): void
    {
        // This migration repairs legacy schemas; the original table migrations
        // own the monthly_rent column lifecycle.
    }
};
