<?php

namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class UpdateWorkOrderStatusRequest extends FormRequest
{
    public function authorize(): bool
    {return true;}

    protected function prepareForValidation(): void
    {$status = $this->input('status');
        if (is_string($status)) {
            $this->merge([
                'status' => trim(strip_tags($status)),
            ]);
        }
    }

    public function rules(): array
    {return ['status' => ['required', 'in:Open,In Progress,Completed'],]; }

    public function messages(): array
    {return [
            'status.required' => 'Work order status is required.',
            'status.in' => 'Please select a valid work order status.',
            ];
    }
}
