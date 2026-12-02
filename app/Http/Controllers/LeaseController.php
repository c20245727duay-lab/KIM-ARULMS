<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreLeaseRequest;
use App\Http\Requests\UpdateLeaseRequest;
use App\Models\ApartmentUnit;
use App\Models\Lease;
use App\Models\Tenant;
use App\Services\ApartmentRentalService;

class LeaseController extends Controller
{
    public function __construct(
        protected ApartmentRentalService $service
    ) {}

    public function index()
    {
        $leases = Lease::query()
            ->select([
                'lease_id',
                'tenant_id',
                'apartment_unit_id',
                'monthly_rent',
                'security_deposit',
                'lease_start',
                'lease_end',
            ])
            ->with([
                'tenant:tenant_id,tenant_name,tenant_email',
                'apartmentUnit:apartment_unit_id,building_id,unit_number,monthly_rent',
                'apartmentUnit.building:building_id,building_block',
                'utilityBills:utility_bill_id,lease_id,utility_charge,total_due,payment_status',
            ])
            ->latest()
            ->paginate(5);

        return response()->json($leases);
    }

    public function create()
    {
        $tenants = Tenant::query()
            ->select(['tenant_id', 'tenant_name', 'tenant_email'])
            ->orderBy('tenant_name')
            ->get();

        $vacantUnits = ApartmentUnit::query()
            ->select([
                'apartment_unit_id',
                'building_id',
                'unit_name',
                'unit_number',
                'monthly_rent',
            ])
            ->with('building:building_id,building_block')
            ->where('status', 'Vacant')
            ->orderBy('unit_number')
            ->get();

        return response()->json([
            'tenants' => $tenants,
            'vacant_units' => $vacantUnits,
        ]);
    }

    public function store(StoreLeaseRequest $request)
    {
        $lease = $this->service->createLease($request->validated());

        return response()->json([
            'message' => 'Lease created successfully.',
            'data' => $lease,
        ], 201);
    }

    public function update(UpdateLeaseRequest $request, string $id)
    {
        $lease = $this->service->updateLease((int) $id, $request->validated());

        return response()->json([
            'message' => 'Lease updated successfully.',
            'data' => $lease,
        ]);
    }
}
