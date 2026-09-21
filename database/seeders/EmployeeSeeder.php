<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Employee;

class EmployeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $employees = [
            ['name' => 'สมชาย ใจดี', 'position' => 'Project Manager'],
            ['name' => 'สมหญิง รักงาน', 'position' => 'Developer'],
            ['name' => 'วิชัย มั่นคง', 'position' => 'Developer'],
            ['name' => 'นภา แสงทอง', 'position' => 'Designer'],
            ['name' => 'ธนากร ศรีสุข', 'position' => 'QA Tester'],
            ['name' => 'ปิยะดา ทองแท้', 'position' => 'Business Analyst'],
        ];

        foreach ($employees as $employee) {
            Employee::create($employee);
        }
    }
}