<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreApartmentUnitRequest;
use App\Http\Requests\UpdateApartmentUnitRequest;
use App\Models\ApartmentUnit;
use App\Models\Building;
use App\Services\ApartmentRentalService;

class ApartmentUnitController extends Controller
{
    protected ApartmentRentalService $service;

    public function __construct(ApartmentRentalService $service)
    {
        $this->service = $service;
    }

    public function index()
    {
        $units = ApartmentUnit::query()
            ->select([
                'apartment_unit_id',
                'building_id',
                'unit_name',
                'unit_number',
                'monthly_rent',
                'status',
            ])
            ->with('building:building_id,building_block')
            ->latest()
            ->paginate(5);

        return response()->json($units);
    }

    public function create()
    {
        return response()->json([
            'buildings' => Building::query()
                ->select(['building_id', 'building_block'])
                ->orderBy('building_block')
                ->get(),
            'statuses' => ['Vacant', 'Occupied', 'Maintenance'],
        ]);
    }

    public function store(StoreApartmentUnitRequest $request)
    {
        $unit = $this->service->createApartmentUnit($request->validated());

        return response()->json([
            'message' => 'Apartment unit created successfully.',
            'data' => $unit->load('building:building_id,building_block'),
        ], 201);
    }

    public function update(UpdateApartmentUnitRequest $request, string $id)
    {
        $unit = $this->service->updateApartmentUnit((int) $id, $request->validated());

        return response()->json([
            'message' => 'Apartment unit updated successfully.',
            'data' => $unit,
        ]);
    }
}
