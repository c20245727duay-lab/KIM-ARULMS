<?php

namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class StoreWorkOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $cleaned = [];

        foreach (['title', 'description', 'priority'] as $field) {
            $value = $this->input($field);

            if (is_string($value)) {
                $cleaned[$field] = trim(strip_tags($value));
            }
        }

        if ($cleaned !== []) {
            $this->merge($cleaned);
        }
    }

    public function rules(): array
    {
        return [
            'apartment_unit_id' => ['required', 'integer', 'exists:apartment_units,apartment_unit_id'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:5000'],
            'priority' => ['required', 'in:Low,Medium,High'],
        ];
    }

    public function messages(): array
    {
        return [
            'apartment_unit_id.required' => 'Please select an apartment unit.',
            'apartment_unit_id.integer' => 'Please select a valid apartment unit.',
            'apartment_unit_id.exists' => 'The selected apartment unit does not exist.',
            'title.required' => 'Work order title is required.',
            'title.max' => 'Work order title must not exceed 255 characters.',
            'description.required' => 'Work order description is required.',
            'description.max' => 'Work order description must not exceed 5000 characters.',
            'priority.required' => 'Priority is required.',
            'priority.in' => 'Please select a valid priority.',
        ];
    }
}
