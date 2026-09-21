<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'name', 'description', 'start_date', 'end_date',
        'budget', 'employee_id', 'status',
    ];

    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }
}