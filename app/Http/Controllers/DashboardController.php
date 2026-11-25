<?php

namespace App\Http\Controllers;

use App\Models\ApartmentUnit;
use App\Models\Lease;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $today = now()->toDateString();

        $unitStats = ApartmentUnit::query()
            ->selectRaw(
                'COUNT(*) as total_units, '
                . 'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as vacant_units, '
                . 'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as occupied_units, '
                . 'SUM(CASE WHEN status = ? THEN 1 ELSE 0 END) as maintenance_units',
                ['Vacant', 'Occupied', 'Maintenance']
            )
            ->first();

        $leaseStats = Lease::query()
            ->selectRaw(
                'COUNT(*) as active_leases, '
                . 'COALESCE(SUM(monthly_rent), 0) as monthly_revenue'
            )
            ->whereDate('lease_start', '<=', $today)
            ->whereDate('lease_end', '>=', $today)
            ->first();

        $stats = [
            'totalUnits' => (int) $unitStats->total_units,
            'vacantUnits' => (int) ($unitStats->vacant_units ?? 0),
            'occupiedUnits' => (int) ($unitStats->occupied_units ?? 0),
            'maintenanceUnits' => (int) ($unitStats->maintenance_units ?? 0),
            'monthlyRevenue' => (float) $leaseStats->monthly_revenue,
            'activeLeases' => (int) $leaseStats->active_leases,
        ];

        $recentLeases = Lease::query()
            ->select([
                'lease_id',
                'tenant_id',
                'apartment_unit_id',
                'monthly_rent',
                'lease_start',
                'lease_end',
            ])
            ->with([
                'tenant:tenant_id,tenant_name',
                'apartmentUnit:apartment_unit_id,building_id,unit_number',
                'apartmentUnit.building:building_id,building_block',
            ])
            ->latest()
            ->limit(5)
            ->get()
            ->map(static fn (Lease $lease): array => [
                'lease_id' => $lease->lease_id,
                'tenant_name' => $lease->tenant->tenant_name,
                'building_block' => $lease->apartmentUnit->building->building_block,
                'unit_number' => $lease->apartmentUnit->unit_number,
                'monthly_rent' => (string) $lease->monthly_rent,
                'lease_start' => $lease->lease_start->toDateString(),
                'lease_end' => $lease->lease_end->toDateString(),
            ]);

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentLeases' => $recentLeases,
        ]);
    }
}
