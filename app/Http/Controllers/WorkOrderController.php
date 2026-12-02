<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreWorkOrderRequest;
use App\Http\Requests\UpdateWorkOrderStatusRequest;
use App\Models\WorkOrder;

class WorkOrderController extends Controller
{
    public function store(StoreWorkOrderRequest $request)
    {
        $data = $request->validated();

        $workOrder = WorkOrder::create($data + ['status' => 'Open']);

        return response()->json([
            'message' => 'Work order created successfully.',
            'data' => $workOrder->load('apartmentUnit.building'),
        ], 201);
    }

    public function updateStatus(UpdateWorkOrderStatusRequest $request, WorkOrder $workOrder)
    {
        $data = $request->validated();

        $workOrder->update($data);

        return response()->json([
            'message' => 'Work order updated successfully.',
            'data' => $workOrder->fresh('apartmentUnit.building'),
        ]);
    }
}
